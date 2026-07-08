import { expect, type FrameLocator, type Locator, type Page } from '@playwright/test';
import { inputByLabel, modalSelector } from '../utils/selectors-extended';
import { tableCell, tableRow } from '../utils/table';
import {
  clearLocalStorage,
  clearSessionStorage,
  setLocalStorageItem,
  setSessionStorageItem,
} from '../utils/storage';

export interface LoginOptions {
  loginPath?: string;
  usernameSelector?: string;
  passwordSelector?: string;
  submitSelector?: string;
  successUrl?: string;
}

const DEFAULT_LOGIN: Required<LoginOptions> = {
  loginPath: '/login',
  usernameSelector: '[data-testid="username"]',
  passwordSelector: '[data-testid="password"]',
  submitSelector: '[data-testid="login-submit"]',
  successUrl: '/dashboard',
};

export async function safeClick(page: Page, selector: string, timeout = 10000): Promise<void> {
  const locator = page.locator(selector);
  await locator.waitFor({ state: 'visible', timeout });
  await locator.click();
}

export async function fillField(page: Page, selector: string, value: string, timeout = 10000): Promise<void> {
  const locator = page.locator(selector);
  await locator.waitFor({ state: 'visible', timeout });
  await locator.clear();
  await locator.fill(value);
}

export async function clearAndType(page: Page, selector: string, text: string): Promise<void> {
  const locator = page.locator(selector);
  await locator.clear();
  await locator.fill(text);
}

export async function waitForVisible(page: Page, selector: string, timeout = 10000): Promise<Locator> {
  const locator = page.locator(selector);
  await locator.waitFor({ state: 'visible', timeout });
  return locator;
}

export async function waitForHidden(page: Page, selector: string, timeout = 10000): Promise<void> {
  await page.locator(selector).waitFor({ state: 'hidden', timeout });
}

export function getByTestId(page: Page, testId: string): Locator {
  return page.getByTestId(testId);
}

export function getByRole(page: Page, role: Parameters<Page['getByRole']>[0], options?: Parameters<Page['getByRole']>[1]): Locator {
  return page.getByRole(role, options);
}

export function getByLabel(page: Page, label: string): Locator {
  return page.getByLabel(label);
}

export function getByPlaceholder(page: Page, placeholder: string): Locator {
  return page.getByPlaceholder(placeholder);
}

export async function login(page: Page, username: string, password: string, options: LoginOptions = {}): Promise<void> {
  const config = { ...DEFAULT_LOGIN, ...options };

  await page.goto(config.loginPath);
  await fillField(page, config.usernameSelector, username);
  await fillField(page, config.passwordSelector, password);
  await safeClick(page, config.submitSelector);
  await expect(page).toHaveURL(new RegExp(config.successUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
}

export async function uploadFile(page: Page, selector: string, filePath: string): Promise<void> {
  await page.locator(selector).setInputFiles(filePath);
}

export async function selectDropdown(page: Page, selector: string, value: string): Promise<void> {
  const locator = page.locator(selector);
  await locator.waitFor({ state: 'visible' });
  await locator.selectOption(value);
}

export async function scrollToElement(page: Page, selector: string): Promise<void> {
  const locator = page.locator(selector);
  await locator.scrollIntoViewIfNeeded();
  await expect(locator).toBeVisible();
}

export function getTableRow(page: Page, row: number): Locator {
  return page.locator(tableRow(row));
}

export function getTableCell(page: Page, row: number, col: number): Locator {
  return page.locator(tableCell(row, col));
}

export function getIframe(page: Page, iframeSelector: string): FrameLocator {
  return page.frameLocator(iframeSelector);
}

export async function withinIframe<T>(
  page: Page,
  iframeSelector: string,
  callback: (frame: FrameLocator) => Promise<T>
): Promise<T> {
  return callback(page.frameLocator(iframeSelector));
}

export async function hoverElement(page: Page, selector: string): Promise<void> {
  const locator = page.locator(selector);
  await locator.waitFor({ state: 'visible' });
  await locator.hover();
}

export async function checkCheckbox(page: Page, selector: string): Promise<void> {
  await page.locator(selector).check();
}

export async function uncheckCheckbox(page: Page, selector: string): Promise<void> {
  await page.locator(selector).uncheck();
}

export async function assertText(page: Page, selector: string, text: string): Promise<void> {
  await expect(page.locator(selector)).toContainText(text);
}

export async function assertUrl(page: Page, path: string): Promise<void> {
  await expect(page).toHaveURL(new RegExp(path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
}

export async function screenshotNamed(page: Page, name: string): Promise<Buffer> {
  return page.screenshot({ path: `${name}.png`, fullPage: true });
}

export async function setLocalStorage(page: Page, key: string, value: string): Promise<void> {
  await setLocalStorageItem(page, key, value);
}

export async function clearPageLocalStorage(page: Page): Promise<void> {
  await clearLocalStorage(page);
}

export async function setSessionStorage(page: Page, key: string, value: string): Promise<void> {
  await setSessionStorageItem(page, key, value);
}

export async function clearPageSessionStorage(page: Page): Promise<void> {
  await clearSessionStorage(page);
}

export async function waitForPageLoad(page: Page): Promise<void> {
  await page.waitForFunction(() => document.readyState === 'complete');
}

export async function dragAndDrop(page: Page, source: string, target: string): Promise<void> {
  await page.locator(source).dragTo(page.locator(target));
}

export async function closeModal(page: Page, closeSelector?: string): Promise<void> {
  const selector =
    closeSelector ?? `${modalSelector()} [aria-label="Close"], ${modalSelector()} .close`;
  await page.locator(selector).first().click();
}

export async function typeSlow(page: Page, selector: string, text: string, delay = 100): Promise<void> {
  const locator = page.locator(selector);
  await locator.waitFor({ state: 'visible' });
  await locator.clear();
  await locator.pressSequentially(text, { delay });
}

export async function doubleClickElement(page: Page, selector: string): Promise<void> {
  const locator = page.locator(selector);
  await locator.waitFor({ state: 'visible' });
  await locator.dblclick();
}

export async function forceClick(page: Page, selector: string): Promise<void> {
  await page.locator(selector).click({ force: true });
}

export function getInputByLabel(page: Page, label: string): Locator {
  return page.locator(inputByLabel(label));
}

export type PageHelpers = ReturnType<typeof bindPageHelpers>;

export function bindPageHelpers(page: Page): {
  safeClick: (selector: string, timeout?: number) => Promise<void>;
  fillField: (selector: string, value: string, timeout?: number) => Promise<void>;
  clearAndType: (selector: string, text: string) => Promise<void>;
  waitForVisible: (selector: string, timeout?: number) => Promise<Locator>;
  waitForHidden: (selector: string, timeout?: number) => Promise<void>;
  getByTestId: (testId: string) => Locator;
  getByRole: (role: Parameters<Page['getByRole']>[0], options?: Parameters<Page['getByRole']>[1]) => Locator;
  getByLabel: (label: string) => Locator;
  getByPlaceholder: (placeholder: string) => Locator;
  login: (username: string, password: string, options?: LoginOptions) => Promise<void>;
  uploadFile: (selector: string, filePath: string) => Promise<void>;
  selectDropdown: (selector: string, value: string) => Promise<void>;
  scrollToElement: (selector: string) => Promise<void>;
  getTableRow: (row: number) => Locator;
  getTableCell: (row: number, col: number) => Locator;
  getIframe: (iframeSelector: string) => FrameLocator;
  withinIframe: <T>(iframeSelector: string, callback: (frame: FrameLocator) => Promise<T>) => Promise<T>;
  hoverElement: (selector: string) => Promise<void>;
  checkCheckbox: (selector: string) => Promise<void>;
  uncheckCheckbox: (selector: string) => Promise<void>;
  assertText: (selector: string, text: string) => Promise<void>;
  assertUrl: (path: string) => Promise<void>;
  screenshotNamed: (name: string) => Promise<Buffer>;
  setLocalStorage: (key: string, value: string) => Promise<void>;
  clearLocalStorage: () => Promise<void>;
  setSessionStorage: (key: string, value: string) => Promise<void>;
  clearSessionStorage: () => Promise<void>;
  waitForPageLoad: () => Promise<void>;
  dragAndDrop: (source: string, target: string) => Promise<void>;
  closeModal: (closeSelector?: string) => Promise<void>;
  typeSlow: (selector: string, text: string, delay?: number) => Promise<void>;
  doubleClickElement: (selector: string) => Promise<void>;
  forceClick: (selector: string) => Promise<void>;
  getInputByLabel: (label: string) => Locator;
} {
  return {
    safeClick: (selector, timeout) => safeClick(page, selector, timeout),
    fillField: (selector, value, timeout) => fillField(page, selector, value, timeout),
    clearAndType: (selector, text) => clearAndType(page, selector, text),
    waitForVisible: (selector, timeout) => waitForVisible(page, selector, timeout),
    waitForHidden: (selector, timeout) => waitForHidden(page, selector, timeout),
    getByTestId: (testId) => getByTestId(page, testId),
    getByRole: (role, options) => getByRole(page, role, options),
    getByLabel: (label) => getByLabel(page, label),
    getByPlaceholder: (placeholder) => getByPlaceholder(page, placeholder),
    login: (username, password, options) => login(page, username, password, options),
    uploadFile: (selector, filePath) => uploadFile(page, selector, filePath),
    selectDropdown: (selector, value) => selectDropdown(page, selector, value),
    scrollToElement: (selector) => scrollToElement(page, selector),
    getTableRow: (row) => getTableRow(page, row),
    getTableCell: (row, col) => getTableCell(page, row, col),
    getIframe: (iframeSelector) => getIframe(page, iframeSelector),
    withinIframe: (iframeSelector, callback) => withinIframe(page, iframeSelector, callback),
    hoverElement: (selector) => hoverElement(page, selector),
    checkCheckbox: (selector) => checkCheckbox(page, selector),
    uncheckCheckbox: (selector) => uncheckCheckbox(page, selector),
    assertText: (selector, text) => assertText(page, selector, text),
    assertUrl: (path) => assertUrl(page, path),
    screenshotNamed: (name) => screenshotNamed(page, name),
    setLocalStorage: (key, value) => setLocalStorage(page, key, value),
    clearLocalStorage: () => clearPageLocalStorage(page),
    setSessionStorage: (key, value) => setSessionStorage(page, key, value),
    clearSessionStorage: () => clearPageSessionStorage(page),
    waitForPageLoad: () => waitForPageLoad(page),
    dragAndDrop: (source, target) => dragAndDrop(page, source, target),
    closeModal: (closeSelector) => closeModal(page, closeSelector),
    typeSlow: (selector, text, delay) => typeSlow(page, selector, text, delay),
    doubleClickElement: (selector) => doubleClickElement(page, selector),
    forceClick: (selector) => forceClick(page, selector),
    getInputByLabel: (label) => getInputByLabel(page, label),
  };
}
