const{test,expect}=require('@playwright/test')
const { title } = require('node:process')

test("Verify Application Title " ,async function({page}) {
    
    await page.goto("https://www.google.com/")

    const url=await page.url()
    console.log("Page url is " +url)

    const title=await page.title 
    console.log("Page Title is" +title)

    await expect(page).toHaveTitle("Google")
})