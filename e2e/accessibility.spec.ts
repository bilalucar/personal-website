import AxeBuilder from '@axe-core/playwright';
import { expect, gotoAndSettle, rejectCookies, sitemapPaths, test } from './fixtures';

test.describe.configure({ mode: 'parallel' });

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

const formatViolations = (violations: { id: string; help: string; nodes: { target: unknown }[] }[]) =>
  violations.map(
    ({ id, help, nodes }) => `${id}: ${help}\n  ${nodes.map((node) => JSON.stringify(node.target)).join('\n  ')}`
  );

for (const path of sitemapPaths) {
  test.describe(path, () => {
    test('axe: no violations, with and without the consent banner', async ({ page, analyticsAttempts }) => {
      await gotoAndSettle(page, path);

      // First visit: the consent banner is open.
      const banner = page.getByRole('region', { name: /^(Çerezler|Cookies)$/ });
      const reject = banner.getByRole('button', { name: /reddet|reject/i });
      await expect(banner).toBeVisible();

      const withBanner = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      expect(formatViolations(withBanner.violations), 'axe violations with the consent banner open').toEqual([]);

      // Reject: the banner closes and nothing is sent to analytics.
      await reject.click();
      await expect(banner).toBeHidden();

      const withoutBanner = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      expect(formatViolations(withoutBanner.violations), 'axe violations after rejecting cookies').toEqual([]);
      expect(analyticsAttempts, 'analytics requests without consent').toEqual([]);
    });

    test('exactly one h1 and no horizontal overflow at 320px', async ({ page, context, baseURL }) => {
      await rejectCookies(context, baseURL!);
      await page.setViewportSize({ width: 320, height: 640 });
      await gotoAndSettle(page, path);

      await expect(page.locator('h1')).toHaveCount(1);

      const overflow = await page.evaluate(() => {
        const root = document.documentElement;
        const wider = [...document.querySelectorAll<HTMLElement>('body *')]
          .filter((element) => element.getBoundingClientRect().right > root.clientWidth + 1)
          .slice(0, 5)
          .map(
            (element) => `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}.${element.className}`
          );

        return { scrollWidth: root.scrollWidth, clientWidth: root.clientWidth, wider };
      });

      expect(
        overflow.scrollWidth,
        `horizontal overflow; widest elements: ${overflow.wider.join(', ')}`
      ).toBeLessThanOrEqual(overflow.clientWidth);
    });
  });
}
