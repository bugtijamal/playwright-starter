import { test as base, Page } from '@playwright/test';
import { when, then, and, given} from '../../step-runner';





declare global {
    var given: (description:string)=>Promise<void>
    var when: (description:string)=>Promise<void>
    var then: (description:string)=>Promise<void>
    var and: (description:string)=>Promise<void>
}

type GlobalFixture  = {
  steps: void;
}


export const test = base.extend<GlobalFixture>({
 steps:[async({page}, use) =>{
   // Block common ad networks globally
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (/googleads|doubleclick|adsystem/.test(url)) return route.abort();
      return route.continue();
    });
     global.given = (description:string) => given(description, page);
     global.when = (description:string) => when(description, page);
     global.then = (description:string) => then(description, page);
     global.and = (description:string) => and(description, page);

     await use();

     delete (global as any).given;
     delete (global as any).when;
     delete (global as any).then;
     delete (global as any).and;
    }, {scope:'test', auto:true}]
  
})