"""Exercise the original UI against a static server, never a Django server."""
import argparse
import asyncio
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import tempfile
from threading import Thread
from urllib.parse import urlparse
from playwright.async_api import async_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'test-results/browser-instance'
OUTPUT.mkdir(parents=True, exist_ok=True)
os.environ["TMPDIR"] = str(ROOT / "test-results")
tempfile.tempdir = str(OUTPUT)
requests = []

class StaticHandler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.mjs':'text/javascript', '.wasm':'application/wasm'}
    def log_request(self, code='-', size='-'):
        requests.append((self.command, self.path, int(code)))

async def boot(page, origin, query=''):
    await page.goto(origin+'/play/'+query)
    for _ in range(120):
        await page.wait_for_timeout(500)
        error = await page.locator('#error').inner_text()
        if error: raise AssertionError(error)
        if await page.locator('#vtt').is_visible(): break
    frame = page.frames[1]
    await frame.locator('#table-workspace').wait_for(timeout=60000)
    await frame.wait_for_function("window.gravewrightRealtime && document.querySelector('[data-table-id]')")
    await page.wait_for_timeout(3000)
    modal = frame.locator('.entry-preferences-modal')
    if await modal.count():
        await modal.locator('[name=interfaceMode]').select_option('classic')
        await expect(frame.locator('body')).to_have_attribute('data-interface-mode', 'classic')
        await expect(frame.locator('[data-classic-sidebar]')).to_be_visible()
        await modal.locator('[name=interfaceMode]').select_option('gravewright')
        await expect(frame.locator('body')).to_have_attribute('data-interface-mode', 'gravewright')
        await modal.locator('[name=dismissed]').check()
        await modal.locator('[type=submit]').click()
        await expect(modal).to_have_count(0)
    return frame

async def run(browser_path):
    server = ThreadingHTTPServer(('127.0.0.1',0),partial(StaticHandler,directory=str(ROOT)))
    Thread(target=server.serve_forever,daemon=True).start()
    origin = f'http://127.0.0.1:{server.server_port}'
    errors, external = [], []
    def observe(context):
        context.on('request',lambda request: external.append(request.url) if urlparse(request.url).scheme in ('http','https') and not request.url.startswith(origin+'/') else None)
        def observe_page(page):
            page.on('pageerror',lambda error:errors.append(str(error)))
            def console(message):
                # Chromium reports invalid GPU draws as warnings, not page errors.
                if message.type == 'error' or 'GL_INVALID_' in message.text or 'WebGL: too many errors' in message.text:
                    errors.append(message.text)
                    print('BROWSER',message.text[:400],flush=True)
            page.on('console',console)
        context.on('page',observe_page)
        for page in context.pages: observe_page(page)
    async with async_playwright() as p:
        with tempfile.TemporaryDirectory(dir=OUTPUT) as profile:
            options = dict(executable_path=browser_path,headless=True,
                args=['--no-sandbox','--enable-unsafe-swiftshader'],viewport={'width':1440,'height':1000})
            context = await p.chromium.launch_persistent_context(profile,**options)
            observe(context)
            page = context.pages[0]
            await page.add_init_script("window.observedMessages=[];window.addEventListener('message',e=>{if(e.data?.type==='socket')observedMessages.push(e.data.event);});")
            frame = await boot(page,origin)
            campaign = await frame.locator('#table-workspace').get_attribute('data-table-id')
            print('Native campaign opened:',campaign,flush=True)
            if not await frame.locator('#chat-form textarea').is_visible():
                await frame.get_by_role('button',name='Chat',exact=True).click()
            entry = frame.get_by_role('textbox',name='Message… (/ for commands)')
            await entry.fill('LOCAL_ONLY_PERSISTENCE_123')
            await entry.press('Enter')
            await frame.locator('#chat-log article').filter(has_text='LOCAL_ONLY_PERSISTENCE_123').wait_for()
            await entry.fill('/r 1d1 + 7')
            await entry.press('Enter')
            await page.wait_for_timeout(1500)
            print('CHAT',await frame.locator('#chat-log').inner_text(),flush=True)
            assert '8' in await frame.locator('#chat-log').inner_text()
            await frame.get_by_role('button',name='Actors',exact=True).click()
            await frame.locator('#actors-panel').get_by_role('button',name='Seraphina Vale Character',exact=True).click()
            await page.wait_for_timeout(4000)
            await frame.get_by_role('textbox',name='Expedition notes',exact=True).fill('LOCAL_SHEET_PERSISTENCE_456')
            await frame.locator('.actor-directory__sheet [data-window=close]').click()
            state = await frame.evaluate('window.gravewrightRealtime.initialContent("maps")')
            scene = state['activeMapId']
            tokens = await frame.evaluate("async path=>(await fetch(path)).json()",f'/api/containers/{campaign}/maps/{scene}/tokens')
            token = next(t for t in tokens['tokens'] if t['name']=='Bram Ironwood')
            await frame.evaluate("data=>window.gravewrightRealtime.resourceCommand('tokens','move',data)",{
                'mapId':scene,'id':token['id'],'expectedVersion':token['version'],'gridX':13,'gridY':10})
            moved = await frame.evaluate("async path=>(await fetch(path)).json()",f'/api/containers/{campaign}/maps/{scene}/tokens')
            assert next(t for t in moved['tokens'] if t['id']==token['id'])['gridX']==13
            # Stop the service worker; the next virtual request must recover routing.
            cdp = await context.new_cdp_session(page)
            await cdp.send('ServiceWorker.enable')
            await cdp.send('ServiceWorker.stopAllWorkers')
            actors = await frame.evaluate("async path=>(await fetch(path)).json()",f'/api/containers/{campaign}/actors')
            actor = next(a for a in actors['actors'] if a['name']=='Seraphina Vale')
            sheet = await frame.evaluate("async path=>(await fetch(path)).json()",f'/api/containers/{campaign}/actors/{actor["id"]}/sheet')
            assert 'LOCAL_SHEET_PERSISTENCE_456' in sheet['data']['fields'].values()
            await frame.get_by_role('button',name='Chat',exact=True).click()
            await frame.get_by_role('button',name='Actors',exact=True).click()
            clock = frame.locator('[role="slider"][aria-valuemax="6"]')
            await clock.click()
            await expect(clock).to_have_attribute('aria-valuenow','2')
            await frame.get_by_role('button',name='Actors',exact=True).click()
            await frame.locator('#actors-panel').get_by_role('button',name='Seraphina Vale Character',exact=True).click()
            await frame.get_by_role('textbox',name='Expedition notes',exact=True).wait_for()
            await page.screenshot(path=str(OUTPUT/'native-sheet.png'))
            assert not await page.locator('#error').inner_text()
            upload = await frame.evaluate("""async campaign=>{
                const canvas=document.createElement('canvas');canvas.width=8;canvas.height=8;
                const ctx=canvas.getContext('2d');ctx.fillStyle='#bf8c45';ctx.fillRect(0,0,8,8);
                const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
                const form=new FormData();form.set('file',blob,'local-only-test.png');
                const result=await fetch('/api/containers/'+campaign+'/library/upload',{method:'POST',body:form});
                if(!result.ok) throw new Error(await result.text());return result.json();
            }""",campaign)
            asset_url='/game/map-assets/'+upload['id']
            media=await frame.evaluate("async path=>Array.from(new Uint8Array(await (await fetch(path)).arrayBuffer()))",asset_url)
            assert len(media)>50
            await context.close()
            # A new browser process with the same profile must restore SQLite.
            context = await p.chromium.launch_persistent_context(profile,**options)
            observe(context)
            print('Restored tabs:',[p.url for p in context.pages],flush=True)
            page = context.pages[0]
            for extra in context.pages[1:]: await extra.close()
            frame = await boot(page,origin)
            assert await frame.locator('#table-workspace').get_attribute('data-table-id') == campaign
            if not await frame.locator('#chat-form textarea').is_visible():
                await frame.get_by_role('button',name='Chat',exact=True).click()
            await frame.locator('#chat-log article').filter(has_text='LOCAL_ONLY_PERSISTENCE_123').wait_for()
            actors = await frame.evaluate("async path=>(await fetch(path)).json()",f'/api/containers/{campaign}/actors')
            assert len(actors['actors'])==3
            sheet = await frame.evaluate("async path=>(await fetch(path)).json()",f'/api/containers/{campaign}/actors/{actor["id"]}/sheet')
            assert 'LOCAL_SHEET_PERSISTENCE_456' in sheet['data']['fields'].values()
            restored = await frame.evaluate("async path=>(await fetch(path)).json()",f'/api/containers/{campaign}/maps/{scene}/tokens')
            assert next(t for t in restored['tokens'] if t['id']==token['id'])['gridX']==13
            assert await frame.locator('[role="slider"][aria-valuemax="6"]').get_attribute('aria-valuenow')=='2'
            second = await context.new_page()
            await second.goto(origin+'/play/')
            await second.locator('#error').wait_for(state='visible')
            assert 'another tab' in await second.locator('#error').inner_text()
            await second.close()
            await page.screenshot(path=str(OUTPUT/'native-restored.png'))
            restored_media=await frame.evaluate("async path=>Array.from(new Uint8Array(await (await fetch(path)).arrayBuffer()))",asset_url)
            assert restored_media==media
            await frame.evaluate("path=>location.href=path",'/game/'+campaign+'/map-builder')
            await frame.locator('[data-builder-canvas]').wait_for(timeout=30000)
            await page.wait_for_timeout(1000)
            await page.screenshot(path=str(OUTPUT/'native-builder.png'))
            assert not await page.locator('#error').inner_text()
            await context.close()
            # Another visitor has an independent database, secret and campaign.
            with tempfile.TemporaryDirectory(dir=OUTPUT) as other_profile:
                context=await p.chromium.launch_persistent_context(other_profile,**options)
                observe(context)
                page=context.pages[0]
                frame=await boot(page,origin,'?lang=pt-BR')
                assert await frame.locator('#table-workspace').get_attribute('data-table-id') != campaign
                assert 'Personagens' in await frame.locator('body').inner_text()
                assert 'LOCAL_ONLY_PERSISTENCE_123' not in await frame.locator('#chat-log').inner_text()
                await page.screenshot(path=str(OUTPUT/'native-portuguese.png'))
                await context.close()
    server.shutdown()
    leaks = [r for r in requests if r[0] not in ('GET','HEAD') or urlparse(r[1]).path.startswith(('/api/','/game/','/inside'))]
    assert not leaks, leaks
    assert not external, external
    assert not errors, errors
    (OUTPUT/'network.json').write_text(json.dumps(requests,indent=2))
    print('PASS: original UI, dice, chat, PDF edits, tokens, clocks, media persistence across browser processes, worker restart, Map Builder, visitor isolation, Portuguese, exclusive storage lock; no campaign HTTP traffic reached the static server.',flush=True)

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--browser',required=True)
    asyncio.run(run(parser.parse_args().browser))
