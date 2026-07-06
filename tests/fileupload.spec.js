const{test,expect}=require('@playwright/test')

test("File upload",async function ({page}) {

    await page.goto("https://the-internet.herokuapp.com/upload")

    await page.locator("#file-upload").setInputFiles("D:/Ravi Shankar/query.txt")

    await page.locator("//input[@id='file-submit']").click()

    await expect(page.locator("\\h3")).toHaveText("File Uploaded!")

    
})