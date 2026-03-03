import { test, expect } from '@playwright/test';
import { Feature, Scenario, Given, When, Then } from './support/bdd';

Feature('@ui Playwright site navigation', () => {
  Scenario('User can navigate to the Get started page', () => {
    test('Get started via homepage', async ({ page }) => {
      await Given('I am on the Playwright homepage', async () => {
        await page.goto('https://playwright.dev');
      });

      await When('I click on the "Get started" link', async () => {
        await page.getByRole('link', { name: 'Get started' }).click();
      });

      await Then('I should see the introduction page', async () => {
        await expect(page).toHaveURL(/.*intro/);
      });
    });
  });
});

