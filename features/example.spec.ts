import { test, Page } from '@playwright/test';
import { getCurrentConfig } from '../config/playwright-config';
import { createPageForSteps, then, when } from '../step-runner';
/**
 * @feature
 */
// let page: Page;
test.describe('open playwright',()=>{
const config = getCurrentConfig();
test.beforeEach(async ({ page}) => {
  // const context = await browser.newContext();
  // page = await context.newPage();
  await createPageForSteps(page);
  if (config.env?.url !== undefined) {
    await page.goto(config.env.url, { waitUntil: 'load' });
  }
  
});

test('scenario open click on start playwright 1', async()=>{
 await when("Click on the 'navbar__brand' button");
 await then("Click on the button with 'Get started' button");
 await then("Click on the button with 'Installation' text");
 await then("Click on the button with 'Actions' text");
})

test('scenario open click on start playwright 2', async()=>{
 await when("Click on the 'navbar__brand' button");
 await then("Click on the button with 'Get started' button");
 await then("Click on the button with 'Installation' text");
 await then("Click on the button with 'Actions' text");
})

test('scenario open click on start playwright 3', async()=>{
 await when("Click on the 'navbar__brand' button");
 await then("Click on the button with 'Get started' button");
 await then("Click on the button with 'Installation' text");
 await then("Click on the button with 'Actions' text");
})

test('scenario open click on start playwright 4', async()=>{
 await when("Click on the 'navbar__brand' button");
 await then("Click on the button with 'Get started' button");
 await then("Click on the button with 'Installation' text");
 await then("Click on the button with 'Actions' text");
})

})


