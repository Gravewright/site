"""Place actors through real pointer drags on native and procedural demo scenes."""
import argparse
import asyncio
from functools import partial
from http.server import ThreadingHTTPServer
import importlib.util
import tempfile
from threading import Thread
from playwright.async_api import async_playwright, expect

spec = importlib.util.spec_from_file_location('browser_smoke', __file__.replace('test-browser-tokens.py', 'test-browser.py'))
smoke = importlib.util.module_from_spec(spec)
spec.loader.exec_module(smoke)

async def read_tokens(frame, campaign, scene):
    return (await frame.evaluate('async path => (await fetch(path)).json()',
        f'/api/containers/{campaign}/maps/{scene}/tokens'))['tokens']

async def place_actor(page, frame, campaign):
    await frame.wait_for_function('window.gravewrightMaps?.board && document.querySelector(".token-workspace")')
    scene = await frame.evaluate('gravewrightMaps.current.id')
    before = await read_tokens(frame, campaign, scene)
    await frame.get_by_role('button', name='Actors', exact=True).click()
    actor = frame.locator('#actors-panel').get_by_role('button', name='Seraphina Vale Character', exact=True)
    box = await actor.bounding_box()
    await page.mouse.move(box['x'] + box['width']/2, box['y'] + box['height']/2)
    await page.mouse.down()
    # The actor panel opens over the board; release on a visible part of the map.
    target = await frame.evaluate('''() => {
        const board = document.querySelector('.game-board__surface').getBoundingClientRect();
        for (const fx of [.3, .2, .4, .75, .85]) for (const fy of [.5, .4, .6]) {
            const x = board.left + board.width * fx, y = board.top + board.height * fy;
            if (document.elementFromPoint(x, y)?.closest('.game-board')) return [x, y];
        }
        return null;
    }''')
    assert target, 'No visible map area to drop the actor on'
    await page.mouse.move(*target, steps=20)
    await page.wait_for_timeout(250)
    await page.mouse.up()
    targets = frame.get_by_role('button', name='Token: Seraphina Vale', exact=True)
    await expect(targets).to_have_count(sum(t['name'] == 'Seraphina Vale' for t in before) + 1)
    after = await read_tokens(frame, campaign, scene)
    created = [t for t in after if t['id'] not in {old['id'] for old in before}]
    assert len(created) == 1 and created[0]['name'] == 'Seraphina Vale', created
    assert not await frame.locator('.token-workspace__status').inner_text()
    await frame.get_by_role('button', name='Actors', exact=True).click()
    print('Placed actor by pointer drag:', scene, flush=True)
    return scene, created[0]['id']

async def run(browser_path, origin=None):
    server = None
    if not origin:
        server = ThreadingHTTPServer(('127.0.0.1', 0), partial(smoke.StaticHandler, directory=str(smoke.ROOT)))
        Thread(target=server.serve_forever, daemon=True).start()
        origin = f'http://127.0.0.1:{server.server_port}'
    errors = []
    try:
        async with async_playwright() as playwright:
            with tempfile.TemporaryDirectory(dir=smoke.OUTPUT) as profile:
                options = dict(executable_path=browser_path, headless=True,
                    args=['--no-sandbox', '--enable-unsafe-swiftshader'], viewport={'width':1440, 'height':1000})
                async def launch():
                    context = await playwright.chromium.launch_persistent_context(profile, **options)
                    page = context.pages[0]
                    for extra in context.pages[1:]: await extra.close()
                    page.on('pageerror', lambda error: errors.append(str(error)))
                    def console(message):
                        if message.type == 'error' or 'GL_INVALID_' in message.text:
                            errors.append(message.text)
                            print('BROWSER', message.text[:400], flush=True)
                    page.on('console', console)
                    return context, page
                context, page = await launch()
                frame = await smoke.boot(page, origin)
                campaign = await frame.locator('#table-workspace').get_attribute('data-table-id')
                saved = [await place_actor(page, frame, campaign)]
                await frame.evaluate('gravewrightMaps.createScene()')
                await frame.locator('[data-map-create=empty]').click()
                form = frame.get_by_role('dialog', name='Empty map', exact=True)
                await form.get_by_label('Scene name', exact=True).fill('Local token test')
                await form.get_by_role('button', name='Create map', exact=True).click()
                await frame.wait_for_function('gravewrightMaps.current?.name === "Local token test"')
                await page.wait_for_timeout(1000)
                saved.append(await place_actor(page, frame, campaign))
                # The user's flow: Map Builder -> procedural dungeon -> apply -> generate scene.
                await frame.evaluate('gravewrightMaps.createScene()')
                await frame.locator('[data-map-create=builder]').click()
                await frame.wait_for_function('document.querySelector("[data-map-builder]")?.getAttribute("aria-busy") === "false"')
                await frame.locator('[data-builder-quick-name]').fill('Local procedural dungeon')
                await frame.locator('[data-builder-dungeons]').click()
                modal = frame.locator('[data-builder-dungeon-modal]')
                await modal.locator('[name=type]').select_option('dungeon')
                for key, value in [('columns','24'), ('rows','20'), ('seed','Local token regression')]:
                    await modal.locator(f'[name={key}]').fill(value)
                await modal.locator('[name=rooms]').select_option('4')
                await modal.locator('[data-builder-dungeon-submit]').click()
                await frame.locator('[data-builder-dungeon-apply]').click(timeout=60000)
                await expect(frame.locator('[data-builder-dungeon-bar]')).to_be_hidden()
                async with page.expect_response(lambda response: response.url.endswith('/generate'), timeout=120000) as generated:
                    await frame.locator('[data-builder-generate]').click()
                response = await generated.value
                assert response.ok, await response.text()
                result = await response.json()
                dungeon = result['project']['sceneId']
                await frame.wait_for_function('id => window.gravewrightMaps?.current?.id === id && !!document.querySelector(".token-workspace")', arg=dungeon, timeout=60000)
                saved.append(await place_actor(page, frame, campaign))
                await page.screenshot(path=str(smoke.OUTPUT/'procedural-token.png'))
                assert not errors, errors
                await context.close()
                context, page = await launch()
                frame = await smoke.boot(page, origin)
                assert await frame.locator('#table-workspace').get_attribute('data-table-id') == campaign
                for scene, token in saved:
                    assert any(row['id'] == token for row in await read_tokens(frame, campaign, scene))
                assert not errors, errors
                await context.close()
        if server:
            leaks = [r for r in smoke.requests if r[0] not in ('GET','HEAD') or r[1].startswith(('/api/','/game/','/inside'))]
            assert not leaks, leaks
        print('PASS: real actor drags on Moonfall, empty map and procedural dungeon; tokens persist after browser restart; no browser errors.', flush=True)
    finally:
        if server: server.shutdown()

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--browser', required=True)
    parser.add_argument('--origin', help='Optional deployed demo origin; all test campaign data remains in a disposable browser profile')
    args = parser.parse_args()
    asyncio.run(run(args.browser, args.origin))
