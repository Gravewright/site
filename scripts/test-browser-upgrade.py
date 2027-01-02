"""Open a campaign saved by an earlier demo build, then use tools added since it.

--previous points to a directory with that build (play/, assets/ and the root
service worker), for example from `git archive <commit>`. Both builds share one
origin and one browser profile, as a returning visitor does.
"""
import argparse
import asyncio
import importlib.util
import json
from http.server import ThreadingHTTPServer
from pathlib import Path
import tempfile
from threading import Thread
import time
import tomllib
from zipfile import ZipFile
from playwright.async_api import async_playwright, expect

spec = importlib.util.spec_from_file_location('browser_smoke', __file__.replace('test-browser-upgrade.py', 'test-browser.py'))
smoke = importlib.util.module_from_spec(spec)
spec.loader.exec_module(smoke)
LOCK = json.loads((smoke.ROOT/'scripts/browser-lock.json').read_text())
with ZipFile(smoke.ROOT/'play/host.zip') as host:
    VERSION = tomllib.loads(host.read('pyproject.toml').decode())['project']['version']
served = {'root': smoke.ROOT}


class SwitchingHandler(smoke.StaticHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(served['root']), **kwargs)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()


async def read(frame, path):
    return await frame.evaluate('async path => (await fetch(path)).json()', path)


async def version(frame):
    return (await read(frame, '/api/admin/status'))['updates']['currentVersion']


async def open_chat(frame):
    if not await frame.locator('#chat-form textarea').is_visible():
        await frame.get_by_role('button', name='Chat', exact=True).click()


def analysis_downloads():
    return [path for _, path, _ in smoke.requests if 'scikit_learn' in path or 'scipy' in path]


async def synthetic_map(frame, campaign, errors):
    """Upload a two-tone map: its left half is the wall the classifier must find."""
    scene = await frame.evaluate("""async campaign => {
        const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
        const ctx=canvas.getContext('2d');ctx.fillStyle='#e6dcd2';ctx.fillRect(0,0,512,512);ctx.fillStyle='#14191e';ctx.fillRect(0,0,256,512);
        const form=new FormData();form.set('map',await new Promise(done=>canvas.toBlob(done,'image/png')),'synthetic.png');
        form.set('name','Synthetic walls');form.set('settings','{}');
        const response=await fetch('/api/containers/'+campaign+'/scene-upload',{method:'POST',body:form});
        if(!response.ok)throw new Error(await response.text());
        return (await response.json()).id;
    }""", campaign)
    # The upload can open the new scene in this page too, so wait for the reload itself.
    seen = len(errors)
    await frame.evaluate('path => {window.beforeReload = true; location.href = path}', f'/game/{campaign}')
    await frame.wait_for_function('id => !window.beforeReload && window.gravewrightMaps?.current?.id === id && !!window.gravewrightMaps.board', arg=scene, timeout=60000)
    # Leaving a page interrupts the reads it had in progress.
    errors[seen:] = [error for error in errors[seen:] if 'TransportError: unreachable' not in error]
    return scene


async def detect_walls(page, frame, scene):
    """Paint samples and run the native classifier inside the browser."""
    assert not analysis_downloads(), 'Opening the tabletop must not download the wall detection libraries'
    # Shortcuts are bound shortly after the board; wait for the layer they select.
    for _ in range(40):
        await frame.locator('body').press('F5')
        if await frame.locator('#table-workspace').get_attribute('data-table-layer') == 'walls': break
        await page.wait_for_timeout(250)
    started = time.perf_counter()
    await frame.locator('[data-dock-tool=wall-training]').click()
    panel = frame.locator('.wall-training')
    await expect(page.locator('#tool-status')).to_contain_text('Downloading wall detection')
    # The download leaves the tabletop usable.
    assert (await read(frame, '/api/module-packages'))
    await panel.wait_for(timeout=180000)
    await expect(page.locator('#tool-status')).to_be_hidden()
    opened = time.perf_counter()
    await expect(panel.locator('[data-training-architecture]')).to_be_enabled(timeout=120000)
    print(f'Wall detection ready {time.perf_counter()-started:.1f}s after its first use; native first request {time.perf_counter()-opened:.1f}s', flush=True)
    assert not await panel.locator('[data-training-error]').inner_text()
    assert analysis_downloads(), 'The wall detection libraries come from this site on first use'

    async def paint(x, y):
        point = await frame.evaluate("""([x,y]) => {const r=document.querySelector('.game-board__surface').getBoundingClientRect(),
            v=window.gravewrightMaps.board.viewport();return [r.left+v.x+x*v.scale,r.top+v.y+y*v.scale];}""", [x, y])
        assert await frame.evaluate("([x,y]) => document.elementFromPoint(x,y)?.className === 'wall-training-overlay'", point), point
        async with page.expect_response(lambda r: r.request.method == 'POST' and r.url.endswith('/wall-training'), timeout=60000) as saved:
            await page.mouse.click(*point)
        response = await saved.value
        assert response.ok, await response.text()
        await expect(panel.locator('[data-training-architecture]')).to_be_enabled(timeout=60000)

    for index in range(15):
        await paint(140 + index % 3 * 45, 60 + index // 3 * 90)
    await panel.locator('[data-training-label=other]').click()
    for index in range(9):
        await paint(320 + index % 3 * 70, 100 + index // 3 * 150)
    detect = panel.locator('[data-training-detect]')
    await expect(detect).to_be_enabled()
    started = time.perf_counter()
    async with page.expect_response(lambda r: r.request.method == 'POST' and r.url.endswith('/wall-training'), timeout=120000) as finished:
        await detect.click()
    response = await finished.value
    assert response.ok, await response.text()
    segments = (await response.json())['preview']['segments']
    assert segments, 'The classifier found no wall'
    print(f'Detected {len(segments)} wall segments in {time.perf_counter()-started:.1f}s', flush=True)
    await expect(panel.locator('[data-training-review]')).to_be_visible()
    assert not await panel.locator('[data-training-error]').inner_text()
    await page.screenshot(path=str(smoke.OUTPUT/'wall-detection.png'))
    async with page.expect_response(lambda r: r.request.method == 'POST' and r.url.endswith('/wall-training'), timeout=60000) as confirmed:
        await panel.locator('[data-training-confirm]').click()
    response = await confirmed.value
    assert response.ok, await response.text()
    await expect(panel).to_have_count(0)
    walls = (await read(frame, f'/api/maps/{scene}/state'))['walls']
    assert walls, 'Confirmed walls must be saved'


async def run(browser_path, previous):
    server = ThreadingHTTPServer(('127.0.0.1', 0), SwitchingHandler)
    Thread(target=server.serve_forever, daemon=True).start()
    origin = f'http://127.0.0.1:{server.server_port}'
    errors = []
    options = dict(executable_path=browser_path, headless=True,
        args=['--no-sandbox', '--enable-unsafe-swiftshader'], viewport={'width':1440, 'height':1000})

    async def launch(playwright, profile):
        context = await playwright.chromium.launch_persistent_context(profile, **options)
        page = context.pages[0]
        for extra in context.pages[1:]: await extra.close()
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('console', lambda message: errors.append(message.text)
            if message.type == 'error' or 'GL_INVALID_' in message.text else None)
        return context, page

    async with async_playwright() as playwright:
        with tempfile.TemporaryDirectory(dir=smoke.OUTPUT) as profile:
            campaign = None
            if previous:
                served['root'] = previous.resolve()
                context, page = await launch(playwright, profile)
                frame = await smoke.boot(page, origin)
                before = await version(frame)
                assert before != VERSION, 'Choose an earlier demo build'
                campaign = await frame.locator('#table-workspace').get_attribute('data-table-id')
                await open_chat(frame)
                entry = frame.get_by_role('textbox', name='Message… (/ for commands)')
                await entry.fill('KEPT_FROM_THE_EARLIER_DEMO'); await entry.press('Enter')
                await frame.locator('#chat-log article').filter(has_text='KEPT_FROM_THE_EARLIER_DEMO').wait_for()
                scene = await frame.evaluate('gravewrightMaps.current.id')
                tokens = await read(frame, f'/api/containers/{campaign}/maps/{scene}/tokens')
                token = next(row for row in tokens['tokens'] if row['name'] == 'Bram Ironwood')
                await frame.evaluate("data=>window.gravewrightRealtime.resourceCommand('tokens','move',data)", {
                    'mapId':scene, 'id':token['id'], 'expectedVersion':token['version'], 'gridX':13, 'gridY':10})
                await page.wait_for_timeout(3000)
                await context.close()
                served['root'] = smoke.ROOT
                smoke.requests.clear()
            context, page = await launch(playwright, profile)
            frame = await smoke.boot(page, origin)
            assert await version(frame) == VERSION
            packages = {row['id']: row['version'] for row in await read(frame, '/api/module-packages')}
            assert f"translator-{packages['gravewright.translator']}.zip" == LOCK['packages'][0]['name'], packages
            if campaign:
                assert await frame.locator('#table-workspace').get_attribute('data-table-id') == campaign
                await open_chat(frame)
                await frame.locator('#chat-log article').filter(has_text='KEPT_FROM_THE_EARLIER_DEMO').wait_for()
                tokens = await read(frame, f'/api/containers/{campaign}/maps/{scene}/tokens')
                assert next(row for row in tokens['tokens'] if row['id'] == token['id'])['gridX'] == 13
                await frame.get_by_role('button', name='Chat', exact=True).click()
                print(f'Saved campaign moved from {before} to {VERSION} with its chat and tokens', flush=True)
            else:
                campaign = await frame.locator('#table-workspace').get_attribute('data-table-id')
            # The scene menu of the current release, with its titled groups.
            await frame.evaluate('gravewrightMaps.showDirectory()')
            await frame.locator('.game-directory__scene').first.click(button='right')
            await expect(frame.get_by_role('menuitem', name='Edit with MapBuilder', exact=True)).to_be_visible()
            await expect(frame.get_by_role('menuitem', name='Floor openings', exact=True)).to_be_disabled()
            await page.keyboard.press('Escape')
            await detect_walls(page, frame, await synthetic_map(frame, campaign, errors))
            assert not await page.locator('#error').inner_text()
            assert not errors, errors
            await context.close()
        with tempfile.TemporaryDirectory(dir=smoke.OUTPUT) as profile:
            # A new Portuguese visitor sees the controls added by the current release.
            context, page = await launch(playwright, profile)
            frame = await smoke.boot(page, origin, '?lang=pt-BR')
            await frame.get_by_role('button', name='Personagens', exact=True).click()
            await frame.locator('#actors-panel').get_by_role('button', name='Seraphina Vale').first.click()
            await expect(frame.locator('.actor-directory__sheet').get_by_role('button', name='Revelar', exact=True)).to_be_visible(timeout=30000)
            await page.screenshot(path=str(smoke.OUTPUT/'portuguese-sheet.png'))
            assert not errors, errors
            await context.close()
    server.shutdown()
    leaks = [r for r in smoke.requests if r[0] not in ('GET', 'HEAD') or r[1].startswith(('/api/', '/game/', '/inside'))]
    assert not leaks, leaks
    print(f'PASS: demo runs Gravewright {VERSION}; saved campaigns, on-demand wall detection and translated controls work without server requests.', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--browser', required=True)
    parser.add_argument('--previous', type=Path, help='Directory with an earlier demo build to upgrade from')
    args = parser.parse_args()
    asyncio.run(run(args.browser, args.previous))
