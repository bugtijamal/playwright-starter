
import { test, Page } from '@playwright/test';
import { getCurrentConfig } from '../config/playwright-config';
import { createPageForSteps, then, when } from '../step-runner';

/**
 * @feature
 */
let page: Page;

test.describe('open playwright',()=>{
const config = getCurrentConfig();
test.beforeEach(async ({ browser }) => {
  const context = await browser.newContext();
  page = await context.newPage();
  await createPageForSteps(page);
  if (config.env?.url !== undefined) {
    await page.goto(config.env?.url, { waitUntil: 'load' });
  }
});


test('scenario open click on start playwright1', async()=>{
  await when("Check 'Get started' button is displayed");
  await when("Click on the 'DocSearch-Button' button");
  await then("Type 'API testing' into the 'docsearch-input'");
  await then("Click on the '.DocSearch-Hit-title' and 'API Testing' text");
  await then("Click on the button with 'Actions' text");
})

test('scenario open click on start playwright2', async()=>{
 await when("Click on the 'navbar__brand' button");
 await then("Click on the button with 'Get started' button");
 await when("Click on the button with 'Projects' text");
 await then("Check element with text 'Projects' is displayed");
 await then("Click on the button with 'Actions' text");
});

})