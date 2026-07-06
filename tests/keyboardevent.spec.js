const{test,expect}=require('@playwright/test')

test("Keyboard actions",async function ({page}) {

    await page.goto("https://www.google.com/")

    await page.locator("#APjFqb").fill("playwright test")

    //await page.keyboard.press("Enter")  

    //await page.keyboard.press("Meta+A")
    //await page.keyboard.press("Backspace")

    //await page.keyboard.type("playwright test")
    await page.keyboard.press("ArrowLeft")
    await page.keyboard.down("Shift")

    for(let i=0;i<4;i++)
    {
        await page.keyboard.press("ArrowLeft")
    }
    await page.keyboard.up("Shift")

    await page.keyboard.press("Backspace")

})