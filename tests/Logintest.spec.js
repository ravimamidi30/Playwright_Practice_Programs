const{test,expect}=require('@playwright/test')

test("LoginTest",async function ({page}) {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").fill("Admin")
    await page.locator("input[name=password]").fill("admin123")
    
    await page.locator("//button[normalize-space()='Login']").click()

    await page.waitForTimeout(5000)
    await expect(page).toHaveURL(/dashboard/)

    await page.getByAltText("profile picture").first().click()

    //await page.locator("//a[normalize-space()='Logout']").click()

    await page.getByText("Logout").click()

    await expect(page).toHaveURL(/login/)
    
})
