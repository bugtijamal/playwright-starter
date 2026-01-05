import { expect, Page } from "@playwright/test";
import { extractfromVarialble } from "../functions/extract-from-variable";

/**
 * @then @step 'check the element with xxx text is displayed'
 */

export default async(page:Page,stepName:string):Promise<void>=>{
    const value = extractfromVarialble(stepName);
    const element = page.getByText(value,{exact:true});
    await expect(element).toBeVisible();
}