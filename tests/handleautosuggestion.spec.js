const{test,expect}=require('@playwright/test')

test("Validateautosuggestion",async function ({page}) {

    await page.goto("https://www.google.com/")

    await page.locator("#APjFqb").fill("Mukesh Otwani")

    await page.waitForSelector("//div[@role='option']")

    await page.keyboard.press("ArrowDown")

    await page.keyboard.press("ArrowDown")

    await page.keyboard.press("Enter")

    
})

test("Validateautosuggestion1",async function ({page}) {

    await page.goto("https://www.google.com/")

    await page.locator("#APjFqb").fill("Mukesh Otwani")

    await page.waitForSelector("//div[@role='option']")

    const element=await page.$$("//div[@role='option']")

    for(let i=0;i<element.length;i++)
    {
        const text=await element[i].textContent()

        console.log(text)

        if(text.includes('youtube'))
        {
            await element[i].click
            break
        }
    }

   

    
})