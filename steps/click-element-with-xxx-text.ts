import { Page } from "@playwright/test"
import { extractfromVarialble } from "../functions/extract-from-variable";

export default async(page:Page,stepName:string):Promise<void>=>{
    const selector = extractfromVarialble(stepName);
    const  element =  page.getByText(selector,{ exact:true})
    if(element && await element.count() > 1){
        await element.nth(0).scrollIntoViewIfNeeded();
        await element.nth(0).hover();
        await element.nth(0).click();
    }
    else if (element && await element.count()== 1){
        await element.scrollIntoViewIfNeeded();
        await element.hover()
        await element.click();
    }
    else{
        throw new Error('the locator. ' +element+' is not found')
    }
}