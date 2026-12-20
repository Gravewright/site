"""Build the pinned native browser distribution from public tracked source only.

Run with the pinned host's Python environment; see docs/browser-instance.md.
Never reads the host .env, database, installed extensions or media.
"""
import argparse
import hashlib
import importlib.metadata as metadata
import io
import json
import os
import re
from pathlib import Path, PurePosixPath
import subprocess
import runpy
import shutil
import tempfile
from urllib.request import urlopen
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
LOCK = json.loads((ROOT / 'scripts/browser-lock.json').read_text())
OUTPUT = ROOT / 'play'


def digest(data):
    return hashlib.sha256(data).hexdigest()


def put(archive, name, data):
    info = ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0))
    info.compress_type = ZIP_DEFLATED
    info.external_attr = 0o100644 << 16
    archive.writestr(info, data)


def patched_source(source, host, node):
    """Apply reviewed native build-source patches, never edit minified assets."""
    patches = LOCK['host'].get('patches', [])
    if not patches:
        return source, []
    scratch = ROOT/'test-results'
    scratch.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='browser-build-', dir=scratch) as directory:
        staging = Path(directory)
        with ZipFile(io.BytesIO(source)) as incoming:
            incoming.extractall(staging)
            original = {name: incoming.read(name) for name in incoming.namelist() if not name.endswith('/')}
        for patch in patches:
            content = (ROOT/patch['file']).read_bytes()
            if digest(content) != patch['sha256']:
                raise RuntimeError('Native patch checksum mismatch: '+patch['file'])
            subprocess.run(['git', 'apply', '-'], input=content, cwd=staging, check=True,
                           env={**os.environ, 'GIT_CEILING_DIRECTORIES':str(scratch)})
        frontend = Path('gravewright/maps/frontend')
        expected = json.loads((staging/frontend/'package.json').read_text())
        for package, version in {**expected['dependencies'], **expected['devDependencies']}.items():
            installed = json.loads((host/frontend/'node_modules'/package/'package.json').read_text())
            if installed['version'] != version:
                raise RuntimeError(f'Install the locked frontend dependency {package} {version} in the host checkout.')
        subprocess.run([node, str(staging/'gravewright/maps/scripts/build.cjs'), str(host/frontend)],
                       cwd=staging/frontend, check=True)
        output, changes = io.BytesIO(), []
        with ZipFile(output, 'w') as archive:
            for name, before in original.items():
                after = (staging/name).read_bytes()
                put(archive, name, after)
                if after != before:
                    changes.append({'file':name, 'original_sha256':digest(before), 'sha256':digest(after)})
        return output.getvalue(), changes


def build(host, node):
    for name, version in LOCK['dependencies'].items():
        if metadata.version(name) != version:
            raise RuntimeError(f'{name} must be {version}; run with the pinned host environment.')
    revision = subprocess.check_output(['git','-C',str(host),'rev-parse',LOCK['host']['revision']],text=True).strip()
    if revision != LOCK['host']['revision']:
        raise RuntimeError('The host revision does not match the browser lock.')
    roots = ['config','gravewright','api','scripts','manage.py','pyproject.toml',
             'LICENSE','LICENSE-EXCEPTION','THIRD_PARTY_NOTICES.md','LICENSES']
    source = subprocess.check_output(['git','-C',str(host),'archive','--format=zip',revision,*roots])
    source, changes = patched_source(source, host, node)
    manifest = {**LOCK['host'], 'patched_files':changes, 'files':[], 'dependencies':LOCK['dependencies']}
    # Files removed from the pinned host must not survive an earlier build.
    shutil.rmtree(OUTPUT/'static', ignore_errors=True)
    with ZipFile(io.BytesIO(source)) as incoming, ZipFile(OUTPUT/'host.zip','w') as archive:
        for name in sorted(incoming.namelist()):
            path = PurePosixPath(name)
            if name.endswith('/') or 'tests' in path.parts or path.name.startswith('test_') or path.name.endswith(('.test.js','.test.mjs')):
                continue
            data = incoming.read(name)
            put(archive,name,data)
            manifest['files'].append({'file':name,'sha256':digest(data)})
            if '/static/' in name:
                target = OUTPUT/'static'/name.split('/static/',1)[1]
                target.parent.mkdir(parents=True,exist_ok=True)
                target.write_bytes(data)
    with ZipFile(OUTPUT/'dependencies.zip','w') as archive:
        for name in sorted(LOCK['dependencies']):
            dist = metadata.distribution(name)
            for file in sorted(dist.files or [],key=str):
                if '..' in file.parts or '__pycache__' in file.parts or file.suffix == '.pyc' or file.name == 'direct_url.json':
                    continue
                put(archive,str(file),Path(dist.locate_file(file)).read_bytes())
    artifacts = [('runtime',artifact) for artifact in LOCK['runtime']] + [('packages',artifact) for artifact in LOCK.get('packages',[])]
    for folder in ('runtime','packages'):
        pinned = {artifact['name'] for kind, artifact in artifacts if kind == folder}
        for path in (OUTPUT/folder).glob('*'):
            if path.name not in pinned:
                path.unlink()
    for folder, artifact in artifacts:
        target = OUTPUT/folder/artifact['name']
        if not target.exists() or digest(target.read_bytes()) != artifact['sha256']:
            data = urlopen(artifact['url'],timeout=120).read()
            if digest(data) != artifact['sha256']:
                raise RuntimeError('Runtime checksum mismatch: '+artifact['name'])
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(data)
    manifest['archives'] = {name:digest((OUTPUT/name).read_bytes()) for name in ('host.zip','dependencies.zip')}
    application_files = ['launch.js', 'worker.js', 'native-transport.js', *sorted(
        str(path.relative_to(OUTPUT)) for path in (OUTPUT/'python').glob('*.py'))]
    build_id = digest(json.dumps({**manifest['archives'],
        'gravewright-browser-sw.js':digest((ROOT/'gravewright-browser-sw.js').read_bytes()), **{
        name:digest((OUTPUT/name).read_bytes()) for name in application_files
    }}, sort_keys=True).encode())[:16]
    index = OUTPUT/'index.html'
    html, replaced = re.subn(r'src="\./launch\.js(?:\?v=[a-f0-9]+)?"',
                            f'src="./launch.js?v={build_id}"', index.read_text())
    if replaced != 1:
        raise RuntimeError('Expected one browser launcher script in play/index.html.')
    index.write_text(html)
    manifest['browser_build'] = build_id
    (OUTPUT/'host-provenance.json').write_text(json.dumps(manifest,indent=2)+'\n')
    pdf = runpy.run_path(str(ROOT/'assets/demo/scripts/moonfall-record-032.py'))['original_pdf']()
    (OUTPUT/'moonfall-record.pdf').write_bytes(pdf)
    print(f'Built original host {revision}: {len(manifest["files"])} source files; {len(changes)} files changed by recorded native compatibility patches.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--host',type=Path,required=True)
    parser.add_argument('--node',default='node',help='Node executable for the locked native frontend build')
    args = parser.parse_args()
    build(args.host.resolve(), args.node)
