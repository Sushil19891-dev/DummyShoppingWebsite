import { test as base } from '@playwright/test'
import { PageManager } from '../Commons/PageManager.ts'

type Myfixture = {
    Pmanager: PageManager,
}


/*export const test =  base.extend<Myfixture>({
    Pmanager:async({browser},use)=>{
        const context = await browser.newContext();
        const page = await context.newPage();
        const PM = new PageManager(page);
        use(PM);

    }
})*/
export const test = base.extend<Myfixture>({

    Pmanager:async({page},use,testInfo)=>{
       // const context = await browser.newContext()
        //const page = await context.newPage();
        const PM = new PageManager(page);
         await use(PM); 

          // Check whether test failed
        if (testInfo.status !== testInfo.expectedStatus) {

            try {

                // Capture screenshot
                const screenshot = await page.screenshot({
                    fullPage: true
                });

                // Attach screenshot to test report
                await testInfo.attach('Failure Screenshot', {
                    body: screenshot,
                    contentType: 'image/png'
                });

            }
            catch (error) {
                console.log('Unable to capture screenshot:', error);
            }
        }
    }

})