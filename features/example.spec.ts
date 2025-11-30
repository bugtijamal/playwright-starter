import { test, Page } from '@playwright/test';
import { getCurrentConfig } from '../config/playwright-config';
import { then, when } from '../step-runner';
/**
 * @feature
 */
let page: Page;
test.describe('open playwright',()=>{
const config = getCurrentConfig();
test.beforeAll(async ({ browser}) => {
  const context = await browser.newContext();
  page = await context.newPage();
  if (config.env?.url !== undefined) {
    await page.goto(config.env.url, { waitUntil: 'load' });
  }
  
});

test('scenario open click on start playwright1', async()=>{
 await when(page, "Click on the 'navbar__brand' button");
 await then(page,"Click on the button with 'getStarted_Sjon' class name");
 await then(page,"Click on the button with 'Installation' text");
 await then(page,"Click on the button with 'Actions' text");
})

test('scenario open click on start playwright2', async()=>{
 await when(page, "Click on the 'navbar__brand' button");
 await then(page,"Click on the button with 'getStarted_Sjon' class name");
 await then(page,"Click on the button with 'Installation' text");
 await then(page,"Click on the button with 'Actions' text");
})

test('scenario open click on start playwright3', async()=>{
 await when(page, "Click on the 'navbar__brand' button");
 await then(page,"Click on the button with 'getStarted_Sjon' class name");
 await then(page,"Click on the button with 'Installation' text");
 await then(page,"Click on the button with 'Actions' text");
})

test('scenario open click on start playwright4', async()=>{
 await when(page, "Click on the 'navbar__brand' button");
 await then(page,"Click on the button with 'getStarted_Sjon' class name");
 await then(page,"Click on the button with 'Installation' text");
 await then(page,"Click on the button with 'Actions' text");
})

test('scenario open click on start playwright5', async()=>{
  await when(page, "Click on the 'navbar__brand' button");
  await then(page,"Click on the button with 'getStarted_Sjon' class name");
  await then(page,"Click on the button with 'Installation' text");
  await then(page,"Click on the button with 'Actions' text");
})

test('scenario open click on start playwright6', async()=>{
  await when(page, "Click on the 'navbar__brand' button");
  await then(page,"Click on the button with 'getStarted_Sjon' class name");
  await then(page,"Click on the button with 'Installation' text");
  await then(page,"Click on the button with 'Actions' text");
  await page.close({runBeforeUnload:true});
});

})


