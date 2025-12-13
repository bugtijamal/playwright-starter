import { Page } from "@playwright/test";
import { extractfromVarialble } from "../functions/extract-from-variable";
import { clickElementLinkByText } from "../functions/click-element-link-by-text";
import { getElementByText } from "../selectors/playwright-selectors";

/**
 * @when @then @step "click on the 'xxx' element text"
 */

export default async(page:Page,stepName:string):Promise<void> => {
const text = extractfromVarialble(stepName);
await clickElementLinkByText(page,getElementByText(text))
}