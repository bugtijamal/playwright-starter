import { Page } from "@playwright/test"

export const clickElementByText = async(page:Page,selector:string): Promise<void> =>{
    await page.getByText(selector).waitFor({state:"visible"})
    if(await page.getByText(selector).count()){
    if(await page.getByText(selector).count() > 1){
        await page.getByText(selector).nth(0).scrollIntoViewIfNeeded()
        await page.getByText(selector).nth(0).hover()
        await page.getByText(selector).nth(0).click()
    }
    else{
        await page.getByText(selector).scrollIntoViewIfNeeded()
        await page.getByText(selector).hover()
        await page.getByText(selector).click()
    }
}
}