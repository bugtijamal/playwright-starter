import { expect, Page } from "@playwright/test"
import { getElementByText } from "../selectors/playwright-selectors"
import { extractfromVarialble } from "../functions/extract-from-variable"

/**
 * @then @step 'check the element xxx does displayed'
 */

export default async(page:Page,stepName:string):Promise<void>=>{
    const selector = extractfromVarialble(stepName)
    await expect(page.locator(getElementByText(selector))).toBeVisible()
}