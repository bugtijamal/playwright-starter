import { Page } from "@playwright/test";
import { UserInfo} from "../config/personas";


export const logingTheUser = async (page:Page, user:UserInfo) => {
    await page.getByLabel('Username').fill(user.name);
    await page.getByLabel('Password').fill(user.password!);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByText(`Hi, ${user.name}!`).isVisible();

}