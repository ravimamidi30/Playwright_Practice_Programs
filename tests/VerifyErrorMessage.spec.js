const{test,expect}=require('@playwright/test')

/*test.use({viewport:{width:1536,height:730}})*/

test("VerifyErrorTestMsg",async function ({page}) {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    console.log (await page.viewportSize().width)
    console.log (await page.viewportSize().height)

    await page.getByPlaceholder("Username").fill("admin")

    await page.getByPlaceholder("Password").fill("admin124")

    await page.locator("//button[normalize-space()='Login']").click()

    const errormsg=await page.locator("//p[contains(@class ,'content-text')]").textContent()

    console.log("Error Message is " +errormsg)

    expect(errormsg.includes("Error")).toBeFalsy()

    expect(errormsg=="Invalid credentials").toBeTruthy()
    
})