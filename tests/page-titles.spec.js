import { expect, test } from '@playwright/test';

const pages = [
  ['/privacy-policy/', 'Privacy Policy', 'Privacy Policy — SpinTyre'],
  ['/DATA-SAFETY', 'Your Data in SpinTyre', 'Your Data — SpinTyre'],
  ['/%64elete-account', 'Delete Your SpinTyre Account', 'Delete Your Account — SpinTyre'],
];

for (const [path, heading, title] of pages) {
  test(`the title matches the support page at ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    await expect(page).toHaveTitle(title);
  });
}

test('the title follows navigation and browser history', async ({ page }) => {
  await page.goto('/data-safety/');
  await page.getByRole('link', { name: 'Privacy Policy', exact: true }).click();
  await expect(page).toHaveTitle('Privacy Policy — SpinTyre');
  await page.goBack();
  await expect(page).toHaveTitle('Your Data — SpinTyre');
});

test('an unknown subpage still gets the missing-page title', async ({ page }) => {
  await page.goto('/privacy-policy/unknown');
  await expect(page).toHaveTitle('Page Not Found — SpinTyre');
});
