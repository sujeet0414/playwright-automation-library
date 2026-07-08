import type { Page, Route } from '@playwright/test';

export async function mockApiResponse(
  page: Page,
  method: string,
  url: string | RegExp,
  response: object,
  statusCode = 200
): Promise<void> {
  await page.route(url, async (route: Route) => {
    if (route.request().method().toUpperCase() !== method.toUpperCase()) {
      await route.continue();
      return;
    }

    await route.fulfill({
      status: statusCode,
      contentType: 'application/json',
      body: JSON.stringify(response),
    });
  });
}

export async function interceptApi(page: Page, url: string | RegExp): Promise<void> {
  await page.route(url, (route) => route.continue());
}

export async function waitForApi(page: Page, url: string | RegExp, timeout = 10000): Promise<void> {
  await page.waitForResponse(
    (response) => {
      const responseUrl = response.url();
      return typeof url === 'string' ? responseUrl.includes(url) : url.test(responseUrl);
    },
    { timeout }
  );
}
