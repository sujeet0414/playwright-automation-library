import { test as base, expect } from '@playwright/test';
import { bindPageHelpers, type PageHelpers } from '../actions';

type AutomationFixtures = {
  auto: PageHelpers;
};

export const test = base.extend<AutomationFixtures>({
  auto: async ({ page }, use) => {
    await use(bindPageHelpers(page));
  },
});

export { expect };
