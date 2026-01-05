import { expect, Page } from "@playwright/test"
import { extractfromVarialble } from "../functions/extract-from-variable"

/**
 * @then @step 'click on the xxx heading element'
 */

export default async(page:Page,stepName:string):Promise<void>=>{
    const text = extractfromVarialble(stepName);
    await page.getByRole('heading', { name: text, exact: true }).hover()
    await page.getByRole('heading', { name: text, exact: true }).click()
}