import { Page } from "@playwright/test"
import { extractfromVarialble } from "../functions/extract-from-variable"
import { clickElementByText } from "../functions/click-element-by-text";

/**
 * @when @then @step "click on the 'xxx' element text"
 */

export default async(page:Page,stepName:string):Promise<void> => {
const text = extractfromVarialble(stepName);
await clickElementByText(page,text)
}