import { Page } from "@playwright/test"

export const clickElement = async(page:Page,selector:string): Promise<void> =>{
    if(await page.locator(selector).count()){
    if(await page.locator(selector).count() > 1){
        await page.locator(selector).nth(0).scrollIntoViewIfNeeded()
        await page.locator(selector).nth(0).hover()
        await page.locator(selector).nth(0).click()
    }
    else{
        await page.locator(selector).scrollIntoViewIfNeeded()
        await page.locator(selector).hover()
        await page.locator(selector).click()
    }
}
}