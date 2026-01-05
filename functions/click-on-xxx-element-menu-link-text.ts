import { expect, Page } from "@playwright/test"

export const clickExxElementMenuLinkText = async(page:Page,selector:string): Promise<void> =>{
    const  element =  page.locator('.menu__link').getByText(selector, { exact:true})
   await expect(element).toBeVisible({timeout:10000})
    if(await element.isVisible() && await element.count() > 1){
        await element.nth(0).scrollIntoViewIfNeeded();
        await element.nth(0).click();
    }
    else if (await element.isVisible() && await element.count()== 1){
        await element.scrollIntoViewIfNeeded();
        await element.click();
    }
    else{
        throw new Error('the locator. ' +element+' is not found')
    }
}