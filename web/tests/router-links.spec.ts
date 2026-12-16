import { test, expect } from '@playwright/test';

test('router intercepts ordinary data-link anchors', async ({ page }) => {
  await page.goto('/l/1/authors');

  const result = await page.evaluate(() => {
    const a = document.createElement('a');
    a.href = '/l/1/books';
    a.setAttribute('data-link', '');
    a.textContent = 'Router test';
    document.body.appendChild(a);

    let defaultPrevented: boolean | undefined;

    document.addEventListener('click', (event) => {
      if (event.target === a) {
        defaultPrevented = event.defaultPrevented;
        event.preventDefault();
      }
    });

    a.click();
    a.remove();

    return defaultPrevented;
  });

  expect(result).toBe(true);
});

test('router does not intercept data-link=false anchors', async ({ page }) => {
  await page.goto('/l/1/authors');

  const result = await page.evaluate(() => {
    const a = document.createElement('a');
    a.href = '/__router_test_download__';
    a.setAttribute('data-link', 'false');
    a.textContent = 'Download test';
    document.body.appendChild(a);

    let defaultPrevented: boolean | undefined;

    document.addEventListener('click', (event) => {
      if (event.target === a) {
        defaultPrevented = event.defaultPrevented;
        event.preventDefault();
      }
    });

    a.click();
    a.remove();

    return defaultPrevented;
  });

  expect(result).toBe(false);
});
