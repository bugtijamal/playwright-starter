import { Page } from "@playwright/test"
import { extractfromVarialble } from "../functions/extract-from-variable"
import {getElementById } from "../selectors/playwright-selectors";
import { clickElement } from "../functions/click-on-the-element";

/**
 * @when @then @step "click on the 'xxx' element id"
 */
export default async(page:Page,stepName:string):Promise<void> => {
const param = extractfromVarialble(stepName);
await clickElement(page,getElementById(param))
}