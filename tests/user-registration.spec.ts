// spec: User registration scenario
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('User Registration', () => {
  test('Complete registration and verify success', async ({ page }) => {
    // Navigate to https://rahulshettyacademy.com/client/#/auth/login
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    // Click on Register here
    await page.getByRole('link', { name: 'Register' }).click();

    // Enter First Name for registration
    await page.getByRole('textbox', { name: 'First Name' }).fill('TestUser');

    // Enter Last Name for registration
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Demo');

    // Enter Email for registration
    const uniqueEmail = `testuserdemo${Date.now()}@gmail.com`;
    await page.getByRole('textbox', { name: 'email@example.com' }).fill(uniqueEmail);

    // Enter Phone Number for registration
    await page.getByRole('textbox', { name: 'enter your number' }).fill('9876543210');

    // Select occupation for registration
    await page.getByRole('combobox').selectOption(['3: Engineer']);

    // Select gender for registration
    await page.getByRole('radio', { name: 'Male', exact: true }).click();

    // Enter Password for registration
    await page.getByRole('textbox', { name: 'Passsword' }).fill('TestPassword@2026');

    // Enter Confirm Password for registration
    await page.getByRole('textbox', { name: 'Confirm Password' }).fill('TestPassword@2026');

    // Check the age confirmation checkbox for registration
    await page.getByRole('checkbox').click();

    // Click Register to submit registration form
    await page.getByRole('button', { name: 'Register' }).click();

    // Verify that registration is successful
    await expect(page.getByText('Account Created Successfully')).toBeVisible();
  });
});
