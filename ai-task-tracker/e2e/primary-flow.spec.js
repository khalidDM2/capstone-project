import { test, expect } from '@playwright/test';

test('primary flow: submit task and view mocked AI result', async ({ page }) => {
  await page.route('**/api/chat', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        reply: 'Mocked AI plan: Start with tests.',
        toolResult: {
          priority: 'High',
          summary: 'Estimated time: 1 hour.',
        },
      }),
    });
  });

  await page.goto('/');
  await page.getByLabel(/task description/i).fill('Ship capstone');
  await page.getByRole('button', { name: /analyze task/i }).click();

  await expect(page.getByText(/mocked ai plan/i)).toBeVisible();
  await expect(page.getByRole('heading', { name: /task analysis/i })).toBeVisible();
});
