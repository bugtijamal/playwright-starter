import { expect, Page } from "@playwright/test"
import { extractfromVarialble } from "../functions/extract-from-variable"

/**
 * @then @step 'check the xxx link element does displayed'
 */

export default async(page:Page,stepName:string):Promise<void>=>{
    const selector = extractfromVarialble(stepName);
    await expect(page.getByRole('link', { name: selector, exact: true })).toBeVisible()
}