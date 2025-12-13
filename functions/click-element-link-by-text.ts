import { Page } from "@playwright/test"

export const clickElementLinkByText = async(page:Page,selector:string): Promise<void> =>{
    const  element =  page.getByRole('link',{ name:selector, exact:true})
    if(element && await element.count() > 1){
        await element.nth(0).scrollIntoViewIfNeeded();
        await element.nth(0).click();
    }
    else if (element && await element.count()== 1){
        await element.scrollIntoViewIfNeeded();
        await element.click();
    }
    else{
        throw new Error('the locator. ' +element+' is not found')
    }
}