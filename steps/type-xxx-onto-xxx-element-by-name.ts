import { Page } from "@playwright/test"
import { extractfromVarialble } from "../functions/extract-from-variable"
import { extractfromSecondVarialble } from "../functions/extract-from-second-variable";

/**
 * @when @then @step "type 'xxx' into on the 'xxx' element by name"
 */

export default async(page:Page,stepName:string):Promise<void> => {
const value = extractfromVarialble(stepName);
const locator = extractfromSecondVarialble(stepName);
await page.locator(`input[name="${locator}"]`).click();
await page.locator(`input[name="${locator}"]`).fill(value);
}