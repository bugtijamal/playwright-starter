

import { getCurrentConfig } from '../config/playwright-config';
import{test} from '../features/globalFixture/globalFixture';
import { userLogins } from '../functions/userLogin';

/**
 * @feature
 */
test.describe('open playwright',()=>{
const config = getCurrentConfig();
test.beforeEach(async ({ page }) => {
  if (config.env?.url !== undefined) {
    // await page.goto(config.env?.url, { waitUntil: 'load' });
    await userLogins(page,'practice',config.env?.url as string);
  }
});


test('scenario open click on start practice expanding testing', async()=>{
  await then("Click on the 'examples-dropdown' elemet");
  await then("Click on the 'Examples' button");
  await when("Click on the 'Form Validation' heading element");
  await then("Type 'Jamal' into the 'Contact Name'");
  await then("Type '014-5651441' into the 'Contact number'");
  await then("Type '2026-12-05' into the 'pickupdate'");
  await when("Select 'cash on delivery' option in the 'payment' select by name");
  await then("Click on the 'Register' button");
  await then("Check the element with 'Thank you for validating your ticket' text is displayed");
})

})


