const{test,expect}=require('@playwright/test')

test.skip("Handle Multiple Browsers",async ({browser}) =>{

        const context=await browser.newContext()
         
        const page=await context.newPage()

        await page.goto("https://freelance-learn-automation.vercel.app/login")

              const newPage =await Promise.all
              {
                  [
                       context.waitForEvent("page"),
                       
                       page.locator("(//a[contains(@href,'facebook')])[1]").click()

                  ]
              }

              await page.waitForTimeout(5000)

              await newPage.locator("//input[@type='email']").fill("ravi@gmail.com")

               await page.waitForTimeout(5000)

})