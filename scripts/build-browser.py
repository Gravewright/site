"""Build the pinned native browser distribution from public tracked source only.

Run with the pinned host's Python environment; see docs/browser-instance.md.
Never reads the host .env, database, installed extensions or media.
"""
import argparse
import hashlib
import importlib.metadata as metadata
import io
import json
from pathlib import Path, PurePosixPath
import subprocess
import runpy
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


def build(host):
    for name, version in LOCK['dependencies'].items():
        if metadata.version(name) != version:
            raise RuntimeError(f'{name} must be {version}; run with the pinned host environment.')
    revision = subprocess.check_output(['git','-C',str(host),'rev-parse',LOCK['host']['revision']],text=True).strip()
    if revision != LOCK['host']['revision']:
        raise RuntimeError('The host revision does not match the browser lock.')
    roots = ['config','gravewright','api','scripts','manage.py','pyproject.toml',
             'LICENSE','LICENSE-EXCEPTION','THIRD_PARTY_NOTICES.md','LICENSES']
    source = subprocess.check_output(['git','-C',str(host),'archive','--format=zip',revision,*roots])
    manifest = {**LOCK['host'], 'files':[], 'dependencies':LOCK['dependencies']}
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
    for folder, artifact in artifacts:
        target = OUTPUT/folder/artifact['name']
        if not target.exists() or digest(target.read_bytes()) != artifact['sha256']:
            data = urlopen(artifact['url'],timeout=120).read()
            if digest(data) != artifact['sha256']:
                raise RuntimeError('Runtime checksum mismatch: '+artifact['name'])
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(data)
    manifest['archives'] = {name:digest((OUTPUT/name).read_bytes()) for name in ('host.zip','dependencies.zip')}
    (OUTPUT/'host-provenance.json').write_text(json.dumps(manifest,indent=2)+'\n')
    pdf = runpy.run_path(str(ROOT/'assets/demo/scripts/moonfall-record-032.py'))['original_pdf']()
    (OUTPUT/'moonfall-record.pdf').write_bytes(pdf)
    print(f'Built original host {revision}: {len(manifest["files"])} source files; native static assets copied byte-for-byte.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--host',type=Path,required=True)
    build(parser.parse_args().host.resolve())
