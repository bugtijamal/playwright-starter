import { Page } from "@playwright/test"
import { extractfromVarialble } from "../functions/extract-from-variable"
import { getElementById } from "../selectors/playwright-selectors";
import { extractfromSecondVarialble } from "../functions/extract-from-second-variable";

/**
 * @when @then @step "type into on the 'xxx' element id"
 */

export default async(page:Page,stepName:string):Promise<void> => {
const value = extractfromVarialble(stepName);
const locator = extractfromSecondVarialble(stepName);
await page.locator(getElementById(locator)).fill(value);

}