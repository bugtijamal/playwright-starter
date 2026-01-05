import { Page } from "@playwright/test";
import { extractfromVarialble } from "../functions/extract-from-variable";
import { clickExxElementMenuLinkText } from "../functions/click-on-xxx-element-menu-link-text";
import { getElementByText } from "../selectors/playwright-selectors";

/**
 * @when @then @step "click on the 'xxx' element text"
 */

export default async(page:Page,stepName:string):Promise<void> => {
const text = extractfromVarialble(stepName);
await clickExxElementMenuLinkText(page,getElementByText(text))
}