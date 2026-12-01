const assert = require('node:assert/strict');
// Playwright is a development tool only; the website has no package dependencies.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge', headless: true });
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.on('pageerror', (error) => errors.push(error.message));
    await page.addInitScript(() => {
      const NativeAudio = window.Audio;
      window.Audio = function (...args) {
        const audio = new NativeAudio(...args);
        window.testMusic = audio;
        return audio;
      };
    });
    await page.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:4173');
    assert.equal((await page.locator('body').innerText()).trim(), '');
    assert.equal(await page.locator('#replay-button').count(), 0);
    await page.locator('#start-button').click();
    await page.waitForFunction(() => testMusic.currentTime > 0.1);
    assert.ok(await page.evaluate(() => testMusic.loop && decodeURIComponent(testMusic.currentSrc).includes('Free Fire Remix')));
    await page.keyboard.press('Space');
    assert.ok(await page.evaluate(() => testMusic.paused));
    const frozen = await page.locator('canvas').evaluate((canvas) => canvas.toDataURL());
    await page.waitForTimeout(150);
    assert.equal(await page.locator('canvas').evaluate((canvas) => canvas.toDataURL()), frozen);
    await page.keyboard.press('Space');
    await page.waitForFunction(() => !testMusic.paused);
    await page.keyboard.press('KeyM');
    assert.ok(await page.evaluate(() => testMusic.muted));
    await page.keyboard.press('KeyM');
    await page.waitForFunction(() => !testMusic.paused && !testMusic.muted);
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, value: true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    assert.ok(await page.evaluate(() => testMusic.paused));
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, value: false });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.waitForFunction(() => !testMusic.paused);
    await page.clock.install();
    await page.clock.fastForward(15000);
    await page.clock.runFor(100);
    assert.equal((await page.locator('body').innerText()).trim(), '');
    await page.clock.fastForward(17000);
    await page.clock.runFor(1600);
    assert.ok(await page.locator('#stage-overlay').isVisible());
    await page.close();

    for (const viewport of [{ width: 390, height: 844 }, { width: 320, height: 568 }, { width: 844, height: 390 }, { width: 768, height: 1024 }]) {
      const touch = await browser.newPage({ viewport, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
      touch.on('pageerror', (error) => errors.push(error.message));
      await touch.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:4173');
      await touch.locator('#start-button').tap();
      assert.ok(await touch.locator('#stage-overlay').isVisible());
      assert.ok(await touch.evaluate(() => {
        const title = document.querySelector('.hero-title').getBoundingClientRect();
        const wish = document.querySelector('.wish').getBoundingClientRect();
        return title.left >= 0 && title.right <= innerWidth && wish.bottom < innerHeight && document.documentElement.scrollWidth <= innerWidth;
      }));
      if (viewport.width === 390) {
        const pixels = () => touch.locator('canvas').evaluate((canvas) => canvas.toDataURL());
        const resting = await pixels();
        await touch.waitForTimeout(150);
        assert.equal(await pixels(), resting);
        await touch.touchscreen.tap(195, 330);
        const illuminated = await pixels();
        assert.notEqual(illuminated, resting);
        await touch.touchscreen.tap(195, 138);
        const wish = await pixels();
        assert.notEqual(wish, illuminated);
        const cdp = await touch.context().newCDPSession(touch);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 190, y: 290 }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 240, y: 300 }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        assert.notEqual(await pixels(), wish);
        assert.equal(await touch.locator('.is-dragging').count(), 0);
        const beforeCancel = await pixels();
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 190, y: 290 }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });
        assert.equal(await pixels(), beforeCancel);
        assert.equal(await touch.locator('.is-dragging').count(), 0);
      }
      await touch.close();
    }
    assert.deepEqual(errors, []);
    console.log('PASS: soundtrack, empty intro, finale, pause/mute/visibility, touch gestures, cancellation, reduced motion and four responsive sizes.');
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
