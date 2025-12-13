import { expect, Page } from "@playwright/test"
import { extractfromVarialble } from "../functions/extract-from-variable"
import { extractfromSecondVarialble } from "../functions/extract-from-second-variable";

/**
 * @then @step 'check the xxx heading element does displayed'
 */

export default async(page:Page,stepName:string):Promise<void>=>{
    const selector = extractfromVarialble(stepName);
    const text = extractfromSecondVarialble(stepName)
    const button = page.locator(selector).and(page.getByText(text)).first();
    await button.hover()
    await button.click()
}