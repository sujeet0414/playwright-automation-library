import type { Locator, Page } from '@playwright/test';

export async function waitForStable(
  page: Page,
  selector: string,
  stableMs = 500,
  timeout = 10000
): Promise<Locator> {
  const locator = page.locator(selector);
  const start = Date.now();

  while (Date.now() - start <= timeout) {
    await locator.waitFor({ state: 'visible', timeout });
    const initialBox = await locator.boundingBox();
    await page.waitForTimeout(stableMs);
    const nextBox = await locator.boundingBox();

    const isStable =
      initialBox &&
      nextBox &&
      initialBox.x === nextBox.x &&
      initialBox.y === nextBox.y &&
      initialBox.width === nextBox.width &&
      initialBox.height === nextBox.height;

    if (isStable) {
      return locator;
    }
  }

  throw new Error(`Element "${selector}" did not stabilize within ${timeout}ms`);
}

export async function retryAction<T>(action: () => Promise<T>, retries = 3, delayMs = 500): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt < retries; attempt += 1) {
    try {
      return await action();
    } catch (error) {
      lastError = error;
      if (attempt < retries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }

  throw lastError;
}
