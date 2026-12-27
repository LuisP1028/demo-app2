import { test, expect } from '@playwright/test';

test.describe('Kuro-Cha tea house site', () => {
  test('loads with zero console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(String(err)));

    await page.goto('/');
    await expect(page).toHaveTitle(/Kuro-Cha/);
    await expect(page.locator('.hero-title')).toBeVisible();
    expect(errors, `console errors: ${errors.join(' | ')}`).toHaveLength(0);
  });

  test('menu renders all items with names and prices', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('.menu-grid .card');
    await expect(cards).toHaveCount(9);
    for (const card of await cards.all()) {
      await expect(card.locator('.card-name')).toContainText(/\$\d+\.\d{2}/);
    }
    // Categories are all represented.
    await expect(page.locator('.card[data-category="matcha"]')).toHaveCount(3);
    await expect(page.locator('.card[data-category="boba"]')).toHaveCount(3);
    await expect(page.locator('.card[data-category="tea"]')).toHaveCount(3);
  });

  test('category filtering shows and hides items', async ({ page }) => {
    await page.goto('/');
    await page.locator('.chip[data-filter="boba"]').click();
    await expect(page.locator('.chip[data-filter="boba"]')).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    await expect(page.locator('.menu-grid .card:not([hidden])')).toHaveCount(3);
    await expect(
      page.locator('.card[data-category="boba"]:visible')
    ).toHaveCount(3);

    await page.locator('.chip[data-filter="matcha"]').click();
    await expect(page.locator('.menu-grid .card:not([hidden])')).toHaveCount(3);
    await expect(page.locator('.card[data-category="matcha"]:visible')).toHaveCount(3);

    await page.locator('.chip[data-filter="all"]').click();
    await expect(page.locator('.menu-grid .card:not([hidden])')).toHaveCount(9);
  });

  test('hero CTA smooth-scrolls to the menu section', async ({ page }) => {
    await page.goto('/');
    await page.locator('a.btn-primary[href="#menu"]').click();
    await expect(page.locator('#menu')).toBeInViewport();
    // Anchor target is the menu section, not a stub.
    await expect(page.locator('#menu .eyebrow')).toContainText(/menu/i);
  });

  test('nav anchor links reach about and visit sections', async ({ page }) => {
    await page.goto('/');
    await page.locator('.site-nav a[href="#about"]').click();
    await expect(page.locator('#about')).toBeInViewport();
    await page.locator('.site-nav a[href="#visit"]').click();
    await expect(page.locator('#visit')).toBeInViewport();
  });

  test('renders usable at 375px mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    // No horizontal overflow at 375px.
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
    await expect(page.locator('.hero-title')).toBeVisible();
    await page.locator('a.btn-primary[href="#menu"]').click();
    await expect(page.locator('#menu')).toBeInViewport();
    await expect(page.locator('.menu-grid .card').first()).toBeVisible();
  });

  test('renders on desktop viewport with color reserved for drinks', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    await expect(page.locator('.hero-title')).toBeVisible();
    // Every card carries a colorful drink visual (an inline SVG with a saturated fill).
    const saturatedFills = await page.$$eval('.card-visual svg stop', (stops) => {
      const hexToHsl = (hex) => {
        const r = parseInt(hex.slice(1, 3), 16) / 255;
        const g = parseInt(hex.slice(3, 5), 16) / 255;
        const b = parseInt(hex.slice(5, 7), 16) / 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const l = (max + min) / 2;
        const d = max - min;
        return d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
      };
      return stops
        .map((s) => s.getAttribute('stop-color'))
        .filter((c) => c && /^#[0-9a-f]{6}$/i.test(c))
        .filter((c) => hexToHsl(c) > 0.3).length;
    });
    expect(saturatedFills).toBeGreaterThanOrEqual(9);
  });
});
