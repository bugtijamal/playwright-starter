import { expect, Page } from "@playwright/test"
import { extractfromVarialble } from "../functions/extract-from-variable"
import { extractfromSecondVarialble } from "../functions/extract-from-second-variable";


/**
 * @then @step 'check the xxx heading element does displayed'
 */

export default async(page:Page,stepName:string):Promise<void>=>{
    const className = extractfromVarialble(stepName);
    const text = extractfromSecondVarialble(stepName)
    const element = page.locator(`.${className}`).and(page.getByText(text,{exact:true})).first();
    expect(await element.count()).toBeGreaterThan(0);
    if(!await element.isVisible()){
        throw new Error(`Element with class '${className}' with text '${text}' is not displayed`);
    }
    await element.hover()
    await element.click()
}