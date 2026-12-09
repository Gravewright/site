"""Verify persistent lighting, pause controls and navigation lifecycle.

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
                await page.locator('.hero img').evaluate('image=>image.decode()')
                hero = page.locator('.atmosphere--hero')
                await expect(hero).to_have_attribute('data-playing', '')
                assert await hero.evaluate('e=>getComputedStyle(e).pointerEvents') == 'none'
                await expect(hero).to_have_attribute('aria-hidden', 'true')
                assert await hero.evaluate('e=>e.getAnimations({subtree:true}).length') == (3 if width > 768 else 2)
                properties = await hero.evaluate('e=>e.getAnimations({subtree:true}).flatMap(a=>Object.keys(a.effect.getKeyframes()[0]))')
                assert set(properties) <= {'offset','computedOffset','easing','composite','opacity','transform'}
                initial = await hero.evaluate('e=>e.getAnimations({subtree:true}).map(a=>a.currentTime)')
                await page.screenshot(path=str(output / f'visible-start-{lang}-{width}.png'))
                # Regression: effects must still move after the old five-second cutoff.
                await page.wait_for_timeout(6200)
                later = await hero.evaluate('e=>e.getAnimations({subtree:true}).map(a=>a.currentTime)')
                assert all(after - before > 6000 for before, after in zip(initial, later))
                await expect(hero).to_have_attribute('data-playing', '')
                await page.screenshot(path=str(output / f'visible-later-{lang}-{width}.png'))

                control = page.locator('[data-effects-toggle]').first
                await control.click()
                await expect(hero).not_to_have_attribute('data-playing', '')
                await expect(control).to_have_text('Retomar efeitos' if lang == 'pt-BR' else 'Resume effects')
                await page.wait_for_timeout(80)
                paused = await hero.evaluate('e=>e.getAnimations({subtree:true}).map(a=>a.currentTime)')
                await page.wait_for_timeout(150)
                frozen = await hero.evaluate('e=>e.getAnimations({subtree:true}).map(a=>a.currentTime)')
                assert paused == frozen, (paused, frozen)

                closing = page.locator('.atmosphere--closing')
                await page.locator('.final-cta').scroll_into_view_if_needed()
                await expect(closing).not_to_have_attribute('data-playing', '')
                last_control = page.locator('[data-effects-toggle]').last
                await expect(last_control).to_have_text('Retomar efeitos' if lang == 'pt-BR' else 'Resume effects')
                await last_control.click()
                await expect(closing).to_have_attribute('data-playing', '')
                await expect(hero).not_to_have_attribute('data-playing', '')
                assert await hero.evaluate('e=>e.getAnimations({subtree:true}).every(a=>a.playState==="paused")')
                # Keyboard activation pauses immediately, and both controls stay in sync.
                await page.keyboard.press('Enter')
                await expect(closing).not_to_have_attribute('data-playing', '')
                await page.locator('h1').scroll_into_view_if_needed()
                await control.click()
                await expect(hero).to_have_attribute('data-playing', '')
                resumed = await hero.evaluate('e=>e.getAnimations({subtree:true}).map(a=>a.currentTime)')
                assert all(now >= previous for now, previous in zip(resumed, frozen))
                assert not await page.evaluate('document.documentElement.scrollWidth > innerWidth + 1')

            # Live reduced-motion changes stop every layer, including paused ones.
            await page.emulate_media(reduced_motion='reduce')
            await expect(hero).not_to_have_attribute('data-playing', '')
            assert await page.locator('[data-atmosphere]').evaluate_all('es=>es.every(e=>e.getAnimations({subtree:true}).length===0)')
            await expect(control).to_be_hidden()
            await page.emulate_media(reduced_motion='no-preference')
            await expect(control).to_be_visible()
            await expect(hero).to_have_attribute('data-playing', '')

            # Lifecycle event coverage, including the browser's persisted restore.
            await page.evaluate("dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}))")
            await expect(hero).not_to_have_attribute('data-playing', '')
            await page.evaluate("dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))")
            await expect(hero).to_have_attribute('data-playing', '')

        # Reduced motion from the first paint and no-JS both retain static light.
        for options in [{'reduced_motion':'reduce'}, {'java_script_enabled':False}]:
            static = await browser.new_context(**options)
            static_page = await static.new_page()
            await static_page.goto(args.origin)
            await expect(static_page.locator('.atmosphere--hero')).to_be_visible()
            assert await static_page.locator('[data-atmosphere]').evaluate_all('es=>es.every(e=>e.getAnimations({subtree:true}).length===0)')
            await static.close()
        assert not errors, errors
        (output / 'results.json').write_text(json.dumps({'languages':['en','pt-BR'], 'viewports':[1440,390], 'errors':errors, 'checks':['continuous visible motion','pause/resume','compositor properties','offscreen','keyboard controls','reduced motion','page lifecycle','no-JS']}, indent=2))
        await browser.close()
    print('PASS: bilingual atmosphere, desktop/mobile, visible sustained motion, pause/resume, lifecycle and static fallbacks.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--browser', required=True)
    parser.add_argument('--origin', default='http://127.0.0.1:4173')
    asyncio.run(run(parser.parse_args()))
