import { Page ,Locator} from "@playwright/test"


export const clickElement = async(page:Page,selector:string): Promise<void> =>{
    const element = await page.locator(selector).isVisible()
    const elementCount = await page.locator(selector).count()
    if(element && elementCount> 1){
        await page.locator(selector).first().scrollIntoViewIfNeeded();
        await page.locator(selector).first().click();
    }
    else if(element && elementCount == 1){ 
      await page.locator(selector).scrollIntoViewIfNeeded();
      await page.locator(selector).click();
    }
    else{
        throw new Error( 'No element with given locator: ' + selector)
       
    }
}