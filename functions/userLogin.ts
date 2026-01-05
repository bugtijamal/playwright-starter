import { Page } from "@playwright/test";
import { personas} from "../config/personas";
import { logingTheUser } from "./loging";

export const userLogins = async (page:Page, name:string, url:string): Promise<void> => {
  const user = personas.filter((persona) => persona.name === name);
  await page.goto(url,{waitUntil:"domcontentloaded"})
  await logingTheUser(page, user[0]);
  await page.waitForLoadState('domcontentloaded');
}