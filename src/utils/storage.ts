import type { Page } from '@playwright/test';

export async function setLocalStorageItem(page: Page, key: string, value: string): Promise<void> {
  await page.evaluate(([storageKey, storageValue]) => {
    localStorage.setItem(storageKey, storageValue);
  }, [key, value] as const);
}

export async function getLocalStorageItem(page: Page, key: string): Promise<string | null> {
  return page.evaluate((storageKey) => localStorage.getItem(storageKey), key);
}

export async function removeLocalStorageItem(page: Page, key: string): Promise<void> {
  await page.evaluate((storageKey) => localStorage.removeItem(storageKey), key);
}

export async function clearLocalStorage(page: Page): Promise<void> {
  await page.evaluate(() => localStorage.clear());
}

export async function setSessionStorageItem(page: Page, key: string, value: string): Promise<void> {
  await page.evaluate(([storageKey, storageValue]) => {
    sessionStorage.setItem(storageKey, storageValue);
  }, [key, value] as const);
}

export async function getSessionStorageItem(page: Page, key: string): Promise<string | null> {
  return page.evaluate((storageKey) => sessionStorage.getItem(storageKey), key);
}

export async function clearSessionStorage(page: Page): Promise<void> {
  await page.evaluate(() => sessionStorage.clear());
}
