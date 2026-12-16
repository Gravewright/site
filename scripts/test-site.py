"""Browser regression checks for the static product site, with disposable profiles.

Run npm run build and npm start first. Requires Playwright and a local Chromium.
No campaign data, application server or external services are used.
"""
import argparse
import asyncio
import json
import os
from pathlib import Path
from playwright.async_api import async_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
VERSION = json.loads((ROOT / 'package.json').read_text())['version']
WIDTHS = [1920, 1440, 1280, 1024, 768, 390, 360]


async def run(args):
    output = ROOT / 'test-results' / 'redesign'
    output.mkdir(parents=True, exist_ok=True)
    # Chromium singleton sockets have a short path limit; keep temp files one level up.
    os.environ.setdefault('TMPDIR', str(output.parent))
    results, errors, external = [], [], []
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=args.browser, headless=True,
                                         args=['--no-sandbox'])
        context = await browser.new_context(permissions=['clipboard-read', 'clipboard-write'])
        page = await context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('request', lambda req: external.append(req.url) if req.url.startswith('http') and not req.url.startswith(args.origin) else None)

        async def visit(path, width=1440):
            await page.set_viewport_size({'width': width, 'height': 900 if width > 768 else 844})
            response = await page.goto(args.origin + path)
            assert response.status == 200, (path, response.status)
            await page.locator('h1').wait_for()
            await page.evaluate('document.fonts.ready')
            overflow = await page.evaluate('document.documentElement.scrollWidth > innerWidth + 1')
            assert not overflow, f'Horizontal page overflow: {path} at {width}'
            results.append({'path': path, 'width': width, 'overflow': False})

        async def load_images():
            await page.evaluate("""async () => {
              for (const img of document.images) {
                if (!img.getClientRects().length) continue;
                img.loading = 'eager';
                await img.decode().catch(() => {});
              }
            }""")
            broken = await page.locator('img').evaluate_all('(images)=>images.filter(i=>i.getClientRects().length && (!i.complete || !i.naturalWidth)).map(i=>i.src)')
            assert not broken, broken

        async def check_tabletop_geometry(lang, formation):
            for width in WIDTHS:
                await page.set_viewport_size({'width':width, 'height':900})
                issues = await page.locator('.tabletop-plan').evaluate('''svg => {
                  const inverse = svg.getScreenCTM().inverse();
                  const box = element => {
                    const b = element.getBoundingClientRect();
                    const p = new DOMPoint(b.left,b.top).matrixTransform(inverse);
                    const q = new DOMPoint(b.right,b.bottom).matrixTransform(inverse);
                    return {x:p.x,y:p.y,w:q.x-p.x,h:q.y-p.y};
                  };
                  const failures = [];
                  const cell = svg.querySelector('pattern').width.baseVal.value;
                  const tokens = [...svg.querySelectorAll('.tabletop-token')].map(box);
                  const die = box(svg.querySelector('.tabletop-die'));
                  const wall = svg.querySelector('.tabletop-walls');
                  const points = Array.from({length:Math.ceil(wall.getTotalLength())},(_,i)=>wall.getPointAtLength(i));
                  tokens.forEach((b,i) => {
                    const x=b.x+b.w/2, y=b.y+b.h/2, r=b.w/2;
                    if (Math.abs((x-cell/2)/cell-Math.round((x-cell/2)/cell))>.01 ||
                        Math.abs((y-cell/2)/cell-Math.round((y-cell/2)/cell))>.01) failures.push('Token off grid: '+i);
                    if (b.w>cell || b.h>cell) failures.push('Token exceeds cell: '+i);
                    if (points.some(p=>Math.hypot(p.x-x,p.y-y)<r+2)) failures.push('Token touches wall: '+i);
                    tokens.slice(i+1).forEach(c=>{
                      if(Math.hypot(c.x+c.w/2-x,c.y+c.h/2-y)<r+c.w/2+2) failures.push('Tokens overlap');
                    });
                  });
                  if(points.some(p=>p.x>die.x-2 && p.x<die.x+die.w+2 && p.y>die.y-2 && p.y<die.y+die.h+2)) failures.push('Die touches wall');
                  for(const b of [...tokens,die]) {
                    if(b.x<0 || b.y<0 || b.x+b.w>svg.viewBox.baseVal.width || b.y+b.h>svg.viewBox.baseVal.height) failures.push('Piece outside board');
                  }
                  return failures;
                }''')
                assert not issues, (lang, formation, width, issues)
                if width in [1440,390]:
                    await page.locator('.tabletop-board').screenshot(path=str(output / f'aligned-{lang}-{formation}-{width}.png'))
            await page.set_viewport_size({'width':1440, 'height':900})

        for lang, home in [('en', '/'), ('pt-BR', '/pt-br.html')]:
            for width in WIDTHS:
                await visit(home, width)
                await load_images()
                warning = page.locator('.hero [data-alpha-notice]')
                await expect(warning).to_be_visible()
                bounds = await warning.bounding_box()
                assert bounds['y'] < (900 if width > 768 else 844), 'Alpha warning outside first viewport'
                recommendation = await warning.locator('p').nth(1).bounding_box()
                assert recommendation['y'] + recommendation['height'] <= (900 if width > 768 else 844), f'Campaign warning below fold at {width}'
                assert not await warning.evaluate("e=>!!e.closest('details')"), 'Warning hidden in disclosure'
                await page.screenshot(path=str(output / f'after-{lang}-{width}.png'))
                if width <= 1100:
                    toggle = page.locator('[data-menu-toggle]')
                    await toggle.click()
                    await expect(toggle).to_have_attribute('aria-expanded', 'true')
                    await expect(page.locator('[data-language]')).to_be_visible()
                    await page.keyboard.press('Escape')
                    await expect(toggle).to_be_focused()
                    await expect(toggle).to_have_attribute('aria-expanded', 'false')
                if width == 1440:
                    await page.screenshot(path=str(output / f'after-{lang}-full.png'), full_page=True)
                    for section in ['map-builder', 'experience', 'about', 'install']:
                        await page.locator('#' + section).screenshot(path=str(output / f'after-{lang}-{section}.png'))
            await visit(home)
            scene = page.locator('[data-tabletop]')
            await scene.scroll_into_view_if_needed()
            await expect(scene).to_have_attribute('data-formation', 'advance')
            await page.wait_for_timeout(850)
            assert await scene.evaluate('e=>e.getAnimations({subtree:true}).length') == 0
            await scene.screenshot(path=str(output / f'tabletop-{lang}-1440.png'))
            await check_tabletop_geometry(lang, 'advance')
            play_turn = scene.locator('[data-play-turn]')
            await play_turn.click()
            await page.wait_for_timeout(100)
            assert await scene.evaluate('e=>e.getAnimations({subtree:true}).length') > 0
            # Interrupt a running turn and confirm the final state settles.
            await play_turn.click()
            await page.wait_for_timeout(850)
            assert await scene.evaluate('e=>e.getAnimations({subtree:true}).length') == 0
            assert 1 <= int(await scene.locator('[data-die-value]').text_content()) <= 20
            await expect(scene.locator('[data-turn-result]')).to_contain_text('2 · D20:')
            await play_turn.focus()
            await page.keyboard.press('Enter')
            assert await scene.evaluate('e=>e.getAnimations({subtree:true}).length') == 0
            await expect(scene.locator('[data-turn-result]')).to_contain_text('3 · D20:')
            await check_tabletop_geometry(lang, 'return')
            await page.emulate_media(reduced_motion='reduce')
            await play_turn.click()
            assert await scene.evaluate('e=>e.getAnimations({subtree:true}).length') == 0
            await page.emulate_media(reduced_motion='no-preference')
            # Re-entering the viewport must not restart the opening scene.
            formation = await scene.get_attribute('data-formation')
            await page.locator('h1').scroll_into_view_if_needed()
            await page.wait_for_timeout(100)
            await scene.scroll_into_view_if_needed()
            await expect(scene).to_have_attribute('data-formation', formation)
            assert await scene.evaluate('e=>e.getAnimations({subtree:true}).length') == 0
            await page.set_viewport_size({'width':390, 'height':844})
            await scene.screenshot(path=str(output / f'tabletop-{lang}-390.png'))
            assert not await page.evaluate('document.documentElement.scrollWidth > innerWidth + 1')
            await page.set_viewport_size({'width':1440, 'height':900})
            tabs = page.get_by_role('tab')
            await tabs.nth(1).click()
            await expect(page.locator('#media-panel-1')).to_be_visible()
            await expect(page.locator('#media-panel-0')).to_be_hidden()
            await page.keyboard.press('ArrowLeft')
            await expect(tabs.nth(0)).to_be_focused()
            await expect(page.locator('#media-panel-0')).to_be_visible()
            # Exercise interrupted transitions and live reduced-motion changes.
            await tabs.nth(1).click()
            await tabs.nth(0).click()
            await page.emulate_media(reduced_motion='reduce')
            await tabs.nth(1).click()
            assert await page.locator('#media-panel-1').evaluate('e=>e.getAnimations().length') == 0
            await page.emulate_media(reduced_motion='no-preference')
            await tabs.nth(0).click()
            video = page.locator('video').first
            await video.evaluate('v=>v.load()')
            await expect(video).to_have_attribute('preload', 'none')
            await page.wait_for_function('document.querySelector("video").readyState >= 1')
            assert await video.evaluate('v=>v.duration') > 50
            await video.evaluate('v=>{v.currentTime=25;v.muted=true;return v.play()}')
            await tabs.nth(1).click()
            assert await video.evaluate('v=>v.paused')
            assert await video.locator('track').count() == 2
            # Existing anchor must survive language change.
            await page.goto(args.origin + home + '#map-builder')
            await page.locator('[data-language]').click()
            assert page.url.endswith('#map-builder'), page.url
            await visit(home)
            links = await page.locator('#downloads .download-link').evaluate_all('(links) => links.map(link => link.href)')
            assert len(links) == 4, links
            for platform in ['windows-x64', 'linux-x86_64', 'macos-arm64', 'macos-x86_64']:
                assert any(link.endswith(f'Gravewright-{VERSION}-{platform}.zip') for link in links), links
            assert not await page.locator('#downloads [data-copy]').count(), 'Graphical installation must not offer terminal commands'
            assert await page.locator('#downloads [data-alpha-notice]').count() == 1
            await page.locator('.faq-list summary').first.click()
            await expect(page.locator('.faq-list details').first).to_have_attribute('open', '')

            paths = [f'/docs/{lang}/index.html', f'/docs/{lang}/api.html', f'/docs/{lang}/map-builder.html',
                     f'/docs/{lang}/upgrading.html', f'/docs/{lang}/getting-started.html',
                     f'/docs/{lang}/tutorial-first-module.html', f'/docs/{lang}/examples-index.html',
                     f'/docs/{lang}/ai.html', f'/wiki/{lang}/index.html',
                     f'/wiki/{lang}/getting-started.html', f'/wiki/{lang}/smart-objects.html',
                     f'/wiki/{lang}/installation.html', f'/wiki/{lang}/backups-updates.html']
            for path in paths:
                for width in [1440, 390]:
                    await visit(path, width)
                    await load_images()
                    await page.screenshot(path=str(output / ('after-' + path.strip('/').replace('/', '-') + f'-{width}.png')))
                    if any(name in path for name in ['upgrading', 'getting-started', 'installation', 'backups-updates']):
                        await expect(page.locator('[data-alpha-notice]')).to_be_visible()
            await visit(f'/docs/{lang}/index.html')
            search = page.locator('#knowledge-search')
            for query in (['tokens', 'API', 'nonexistent-gravewright-term-987'] if lang == 'en' else ['instalação', 'instalacao', 'tokens', 'nonexistent-gravewright-term-987']):
                await search.fill(query)
                await page.wait_for_timeout(400)
                if query.startswith('nonexistent'):
                    assert await page.locator('#search-results a').count() == 0
                else:
                    await expect(page.locator('#search-results a').first).to_be_visible()
            await search.fill('tokens')
            await page.wait_for_timeout(300)
            await search.press('ArrowDown')
            await expect(page.locator('#search-results a').first).to_be_focused()
            await page.keyboard.press('Escape')
            await expect(search).to_be_focused()
            await page.locator('[data-search-clear]').click()
            await expect(search).to_have_value('')
            await visit(f'/docs/{lang}/tutorial-first-module.html')
            copy = page.locator('[data-copy]').first
            expected = await page.locator('[data-code="' + await copy.get_attribute('data-copy') + '"]').inner_text()
            await copy.click()
            assert await page.evaluate('navigator.clipboard.readText()') == expected.strip()
            await page.locator('.kb-prose h2[id]').first.evaluate('e=>location.hash=e.id')
            await page.locator('[data-language]').click()
            await page.wait_for_timeout(200)
            assert await page.evaluate('!!document.getElementById(decodeURIComponent(location.hash.slice(1)))'), page.url
            # Local search failures remain actionable, and retry after clearing succeeds.
            await visit(f'/docs/{lang}/index.html')
            await page.route('**/knowledge-search.json', lambda route: route.abort())
            await page.locator('#knowledge-search').fill('tokens')
            await page.wait_for_timeout(400)
            assert await page.locator('.kb-search-status').inner_text() == await page.locator('[data-search]').get_attribute('data-error-label')
            await page.unroute('**/knowledge-search.json')
            await page.locator('#knowledge-search').fill('API')
            await page.wait_for_timeout(400)
            await expect(page.locator('#search-results a').first).to_be_visible()

        nojs = await browser.new_context(java_script_enabled=False, viewport={'width':390, 'height':844})
        offline_page = await nojs.new_page()
        for path in ['/', '/pt-br.html', '/wiki/en/index.html', '/docs/pt-BR/api.html']:
            await offline_page.goto(args.origin + path)
            await expect(offline_page.locator('h1')).to_be_visible()
            await expect(offline_page.locator('[data-language]')).to_be_visible()
            assert not await offline_page.evaluate('document.documentElement.scrollWidth > innerWidth + 1'), path
            if path in ['/', '/pt-br.html']:
                assert await offline_page.locator('[data-alpha-notice]').count() == 2
                await expect(offline_page.locator('#media-panel-1')).to_be_visible()
                await expect(offline_page.locator('[data-play-turn]')).to_be_hidden()
                await expect(offline_page.locator('.tabletop-board')).to_be_visible()
        assert not errors, errors
        assert not external, external
        (output / 'browser-results.json').write_text(json.dumps({'pages':results,'errors':errors,'external':external,'checks':'layout, alpha, menu, tabs, video, search, clipboard, language, no-JS'},indent=2))
        await browser.close()
        print(f'PASS: {len(results)} layout checks; bilingual interactions, media, search, clipboard, no-JS; no page errors or external requests.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--browser', required=True)
    parser.add_argument('--origin', default='http://127.0.0.1:4173')
    asyncio.run(run(parser.parse_args()))
