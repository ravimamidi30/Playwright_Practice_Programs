const{test,expect}=require('@playwright/test')
const { log } = require('node:console')

test("Dropdown check",async function ({page}) {

    await page.goto("https://freelance-learn-automation.vercel.app/signup")

    await page.locator("#state").selectOption({label:'Goa'})

    //await page.waitForTimeout(1000)

    await page.locator("#state").selectOption({value:'Telangana'})

    //await page.waitForTimeout(3000)

    await page.locator("#state").selectOption({index:4})


   /* const dropvalue=await page.locator("#state").textContent()

    console.log("Dropdown values" +dropvalue);

    await expect(dropvalue.includes("Ravi")).toBeTruthy() */

    let state=await page.$("#state")

    let allelements=await page.$$("option")

    let ddstatus=false;

    for(let i=0;i<allelements.length;i++)
    {
        let element=allelements[i]

        let value=await element.textContent()

        if(value.includes("Sikkim"))
        {
            ddstatus=true;
            break
        }

        console.log ("The dropdown values present is"+value)

        
    }
    await expect(ddstatus).toBeTruthy()

    await page.locator("#hobbies").selectOption(['Playing','Swimming'])
    await page.waitForTimeout(3000)
})