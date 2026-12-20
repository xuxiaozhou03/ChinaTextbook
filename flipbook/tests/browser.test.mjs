import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

test('grade 2 time lesson works on desktop and mobile', async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
    await page.locator('#bookPage').evaluate(img => img.decode());
    const width = await page.locator('#bookPage').evaluate(img => img.naturalWidth);
    assert.ok(width > 500, 'first textbook page image should load');

    await page.locator('[data-point="minute"]').click();
    assert.equal(await page.locator('#panelTitle').textContent(), '分针走一小格');
    await page.locator('#minuteRange').evaluate(el => {
      el.value = '1';
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    assert.equal(await page.locator('#clockTime').textContent(), '3:01');
    assert.match(await page.locator('#observation').textContent(), /1分钟/);
    await page.locator('[data-step="60"]').click();
    assert.equal(await page.locator('#clockTime').textContent(), '4:00');

    await page.locator('#next').click();
    assert.equal(await page.locator('#pageIndex').textContent(), '2');
    await page.locator('[data-point="five"]').click();
    assert.equal(await page.locator('#clockTime').textContent(), '3:20');
    assert.match(await page.locator('#observation').textContent(), /20分钟/);

    await page.locator('#next').click();
    await page.locator('[data-point="daily"]').click();
    assert.match(await page.locator('#panelBody').textContent(), /9:15/);

    await page.locator('#next').click();
    await page.locator('[data-point="read"]').click();
    assert.equal(await page.locator('#clockTime').textContent(), '3:35');

    await page.locator('#next').click();
    await page.locator('[data-point="schedule"]').click();
    assert.match(await page.locator('#panelBody').textContent(), /3:00–3:20/);

    await page.locator('#next').click();
    await page.locator('[data-point="quarter"]').click();
    assert.equal(await page.locator('#clockTime').textContent(), '3:15');

    await mkdir('artifacts', { recursive: true });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.screenshot({ path: 'artifacts/grade2-desktop.png', fullPage: true });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload({ waitUntil: 'networkidle' });
    await page.locator('#bookPage').evaluate(img => img.decode());
    await page.locator('[data-point="minute"]').click();
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth
    }));
    assert.ok(dimensions.document <= dimensions.viewport + 1, 'mobile layout should not overflow horizontally');
    await page.screenshot({ path: 'artifacts/grade2-mobile.png', fullPage: true });
  } finally {
    await browser.close();
  }
});
