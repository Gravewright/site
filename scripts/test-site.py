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
    output = ROOT / 'test-results' / 'site'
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

        for lang, home in [('en', '/'), ('pt-BR', '/pt-br.html')]:
            for width in WIDTHS:
                await visit(home, width)
                await load_images()
                warning = page.locator('[data-alpha-notice]')
                await expect(warning).to_have_count(1)
                await expect(warning).to_be_visible()
                bounds = await warning.bounding_box()
                assert bounds['y'] + bounds['height'] <= (900 if width > 768 else 844), f'Alpha warning below the first screen at {width}'
                assert await page.locator('main > section').count() == 4
                small = await page.evaluate('''() => [...document.querySelectorAll('main *, footer *')]
                  .filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12).map(e => e.textContent)''')
                assert not small, small
                await page.screenshot(path=str(output / f'{lang}-{width}.png'), full_page=True)
                if width <= 1100:
                    toggle = page.locator('[data-menu-toggle]')
                    await toggle.click()
                    await expect(toggle).to_have_attribute('aria-expanded', 'true')
                    await expect(page.locator('[data-language]')).to_be_visible()
                    await page.keyboard.press('Escape')
                    await expect(toggle).to_be_focused()
                    await expect(toggle).to_have_attribute('aria-expanded', 'false')
            await visit(home)
            # Existing anchor must survive language change.
            await page.goto(args.origin + home + '#features')
            await page.locator('[data-language]').click()
            assert page.url.endswith('#features'), page.url
            await visit(home)
            links = await page.locator('#download .download-link').evaluate_all('(links) => links.map(link => link.href)')
            assert len(links) == 4, links
            for platform in ['windows-x64', 'linux-x86_64', 'macos-arm64', 'macos-x86_64']:
                assert any(link.endswith(f'Gravewright-{VERSION}-{platform}.zip') for link in links), links
            # Each text shows its own capture and links to the full image.
            for showcase, count in (('#map-builder', 3), ('#features', 4)):
                items = page.locator(f'{showcase} [data-shot]')
                assert await items.count() == count
                for index in [*range(1, count), 0]:
                    item = items.nth(index)
                    await item.click()
                    shown = page.locator(f'{showcase} .media-frame:visible')
                    await expect(shown).to_have_count(1)
                    await expect(shown).to_have_attribute('data-media', await item.get_attribute('data-shot'))
                    await expect(item).to_have_attribute('aria-current', 'true')
                    await load_images()
                    assert (await page.request.get(await item.evaluate('link => link.href'))).status == 200
                await items.nth(1).focus()
                await page.keyboard.press('Enter')
                await expect(page.locator(f'{showcase} .media-frame:visible')).to_have_attribute('data-media', await items.nth(1).get_attribute('data-shot'))
                assert page.url.endswith(home), page.url
            effects = page.locator('[data-effects-toggle]')
            await page.locator('#top').scroll_into_view_if_needed()
            await expect(page.locator('#atmosphere-hero')).to_have_attribute('data-playing', '')
            await effects.click()
            assert await page.locator('#atmosphere-hero').get_attribute('data-playing') is None
            await expect(effects).to_have_text(await effects.get_attribute('data-resume-label'))
            await visit(home, 390)
            assert await page.locator('.showcase .media-frame:visible').count() == 7

            paths = [f'/docs/{lang}/index.html', f'/docs/{lang}/api.html', f'/docs/{lang}/map-builder.html',
                     f'/docs/{lang}/upgrading.html', f'/docs/{lang}/merchants.html', f'/wiki/{lang}/release-0-5-0.html', f'/docs/{lang}/getting-started.html',
                     f'/docs/{lang}/module-api.html', f'/docs/{lang}/module-upgrade.html', f'/docs/{lang}/tutorial-first-module.html', f'/wiki/{lang}/floors.html', f'/wiki/{lang}/release-0-6-1.html', f'/docs/{lang}/examples-index.html',
                     f'/docs/{lang}/ai.html', f'/wiki/{lang}/index.html',
                     f'/wiki/{lang}/getting-started.html', f'/wiki/{lang}/smart-objects.html',
                     f'/wiki/{lang}/installation.html', f'/wiki/{lang}/backups-updates.html']
            for path in paths:
                for width in [1440, 390]:
                    await visit(path, width)
                    await load_images()
                    await page.screenshot(path=str(output / (path.strip('/').replace('/', '-') + f'-{width}.png')))
                    assert not await page.locator('[data-alpha-notice]').count(), path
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
            await visit(f'/docs/{lang}/module-api.html')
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
                await expect(offline_page.locator('[data-alpha-notice]')).to_be_visible()
                await expect(offline_page.locator('.download-link').first).to_be_visible()
        assert not errors, errors
        assert not external, external
        (output / 'browser-results.json').write_text(json.dumps({'pages':results,'errors':errors,'external':external,'checks':'layout, alpha, menu, captures, effects, search, clipboard, language, no-JS'},indent=2))
        await browser.close()
        print(f'PASS: {len(results)} layout checks; bilingual interactions, captures, search, clipboard, no-JS; no page errors or external requests.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--browser', required=True)
    parser.add_argument('--origin', default='http://127.0.0.1:4173')
    asyncio.run(run(parser.parse_args()))
