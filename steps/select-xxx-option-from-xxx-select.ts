
import { Page } from "@playwright/test";
import { extractfromSecondVarialble } from "../functions/extract-from-second-variable";
import { extractfromVarialble } from "../functions/extract-from-variable";

/**
 * @when @then @step "select xxx option from xxx select"
 */


export default async(page:Page,stepName:string):Promise<void> => {
const value = extractfromVarialble(stepName);
const locator = extractfromSecondVarialble(stepName);
await page.locator(`select[name="${locator}"]`).selectOption({label:value});
}