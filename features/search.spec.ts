
import { test, Page } from '@playwright/test';
import { getCurrentConfig } from '../config/playwright-config';
import { then, when } from '../step-runner';

/**
 * @feature
 */
let page: Page;

test.describe('open playwright',()=>{
const config = getCurrentConfig();
test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  page = await context.newPage();
  if (config.env?.url !== undefined) {
    await page.goto(config.env?.url, { waitUntil: 'load' });
  }
});


test('scenario open click on start playwright1', async()=>{
 await when(page, "Click on the 'DocSearch-Button' button");
 await then(page, "Type 'API testing' into the 'docsearch-input'");
 await then(page,"Click on the button with class name 'DocSearch-Hit-content-wrapper'");
 await then(page,"Click on the button with 'Actions' text");
})

test('scenario open click on start playwright2', async()=>{
 await when(page, "Click on the 'navbar__brand' button");
 await when(page,"Click on the button with 'Projects' text");
 await then(page,"Check element with text 'Projects' is displayed");
 await then(page,"Click on the button with 'Actions' text");
 await page.close({runBeforeUnload:true});
});

})