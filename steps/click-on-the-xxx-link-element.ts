import { Page } from "@playwright/test"
import { extractfromVarialble } from "../functions/extract-from-variable"

/**
 * @when @then @step "click on the 'xxx' hfref link"
 */

export default async(page:Page,stepName:string):Promise<void> => {
const linkvalue = extractfromVarialble(stepName);
await page.locator('.card-custom:has-text("'+linkvalue+'")').locator('a.my-link').click();

}