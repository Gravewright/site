"""Verify finite decorative lighting, interruption and navigation lifecycle.

Requires the built site served locally, Playwright and a Chromium executable.
All profiles and captures are disposable; no application data is used.
"""
import argparse
import asyncio
import json
import os
from pathlib import Path
from playwright.async_api import async_playwright, expect

ROOT = Path(__file__).resolve().parents[1]


async def run(args):
    output = ROOT / 'test-results' / 'atmosphere'
    output.mkdir(parents=True, exist_ok=True)
    os.environ['TMPDIR'] = str(output.parent)
    errors = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=args.browser, args=['--no-sandbox'])
        context = await browser.new_context()
        page = await context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        for path, lang in [('/', 'en'), ('/pt-br.html', 'pt-BR')]:
            for width in [1440, 390]:
                await page.set_viewport_size({'width': width, 'height': 900})
                await page.goto(args.origin + path)
                hero = page.locator('.atmosphere--hero')
                await expect(hero).to_have_attribute('data-playing', '')
                assert await hero.evaluate('e=>getComputedStyle(e).pointerEvents') == 'none'
                await expect(hero).to_have_attribute('aria-hidden', 'true')
                assert await hero.evaluate('e=>e.getAnimations({subtree:true}).length') == (2 if width > 768 else 1)
                timings = await hero.evaluate('''e=>e.getAnimations({subtree:true}).map(a=>({
                    duration:a.effect.getTiming().duration, delay:a.effect.getTiming().delay,
                    iterations:a.effect.getTiming().iterations,
                    properties:Object.keys(a.effect.getKeyframes()[0])}))''')
                for timing in timings:
                    assert timing['iterations'] == 1
                    assert timing['duration'] + timing['delay'] <= 5000
                    assert set(timing['properties']) <= {'offset','computedOffset','easing','composite','opacity','transform'}
                # Inspect a stable midpoint without slowing the production timing.
                await hero.evaluate('e=>e.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=a.effect.getTiming().duration/2})')
                await page.screenshot(path=str(output / f'light-{lang}-{width}.png'))
                await hero.evaluate('e=>e.getAnimations({subtree:true}).forEach(a=>a.play())')
                await expect(hero).not_to_have_attribute('data-playing', '', timeout=5500)
                assert await hero.evaluate('e=>e.getAnimations({subtree:true}).length') == 0
                await page.locator('#map-builder').scroll_into_view_if_needed()
                await page.locator('h1').scroll_into_view_if_needed()
                await page.wait_for_timeout(100)
                assert await hero.evaluate('e=>e.getAnimations({subtree:true}).length') == 0
                assert not await page.evaluate('document.documentElement.scrollWidth > innerWidth + 1')

            # Live preference changes finish the pass and never replay it.
            await page.reload()
            hero = page.locator('.atmosphere--hero')
            await expect(hero).to_have_attribute('data-playing', '')
            await page.emulate_media(reduced_motion='reduce')
            await expect(hero).not_to_have_attribute('data-playing', '')
            await page.emulate_media(reduced_motion='no-preference')
            assert await hero.evaluate('e=>e.getAnimations({subtree:true}).length') == 0

            await page.reload()
            await expect(hero).to_have_attribute('data-playing', '')
            await page.keyboard.press('Tab')
            await expect(hero).not_to_have_attribute('data-playing', '')
            await page.locator('.final-cta').scroll_into_view_if_needed()
            await page.wait_for_timeout(100)
            assert await page.locator('.atmosphere--closing').evaluate('e=>e.getAnimations({subtree:true}).length') == 0

            await page.goto(args.origin + path)
            await expect(hero).to_have_attribute('data-playing', '')
            await page.locator('#map-builder').scroll_into_view_if_needed()
            await expect(hero).not_to_have_attribute('data-playing', '')
            closing = page.locator('.atmosphere--closing')
            await page.locator('.final-cta').scroll_into_view_if_needed()
            await expect(closing).to_have_attribute('data-playing', '')
            await page.locator('.final-cta').screenshot(path=str(output / f'closing-{lang}.png'))
            await expect(closing).not_to_have_attribute('data-playing', '', timeout=5000)

            # Lifecycle event coverage, including the browser's persisted restore.
            await page.goto(args.origin + path)
            await expect(hero).to_have_attribute('data-playing', '')
            await page.evaluate("dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}))")
            await expect(hero).not_to_have_attribute('data-playing', '')
            await page.evaluate("dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))")
            await page.locator('.final-cta').scroll_into_view_if_needed()
            await expect(closing).to_have_attribute('data-playing', '')
            await page.keyboard.press('Tab')
            await expect(closing).not_to_have_attribute('data-playing', '')

        # Reduced motion from the first paint and no-JS both retain static light.
        for options in [{'reduced_motion':'reduce'}, {'java_script_enabled':False}]:
            static = await browser.new_context(**options)
            static_page = await static.new_page()
            await static_page.goto(args.origin)
            await expect(static_page.locator('.atmosphere--hero')).to_be_visible()
            assert await static_page.locator('[data-atmosphere]').evaluate_all('es=>es.every(e=>e.getAnimations({subtree:true}).length===0)')
            await static.close()
        assert not errors, errors
        (output / 'results.json').write_text(json.dumps({'languages':['en','pt-BR'], 'viewports':[1440,390], 'errors':errors, 'checks':['finite','compositor properties','no replay','offscreen','keyboard','reduced motion','page lifecycle','no-JS']}, indent=2))
        await browser.close()
    print('PASS: bilingual atmosphere, desktop/mobile, finite completion, interruptions, lifecycle and static fallbacks.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--browser', required=True)
    parser.add_argument('--origin', default='http://127.0.0.1:4173')
    asyncio.run(run(parser.parse_args()))
