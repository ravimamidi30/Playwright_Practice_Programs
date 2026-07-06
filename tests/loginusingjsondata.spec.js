const{test,expect}=require('@playwright/test')

const testdata=JSON.parse(JSON.stringify(require("../logindata.json")))

  test.describe("Data Driven Login Test",function () 
  {
    
            for(const data of testdata)
            {
                 test.describe(`Login with users ${data.id}`,function()
                 {

                        test('login To Application', async ({page}) =>
                        {

                        await page.goto("https://freelance-learn-automation.vercel.app/login")

                        await page.getByPlaceholder("Enter Email").fill(data.username)

                        await page.getByPlaceholder("Enter Password").fill(data.password)

                        await page.pause()
                        } ) ;            
                
                  } )
            
            }


  })


//test("Login Using Json data",async function ({page}) {

    //await page.goto("https://freelance-learn-automation.vercel.app/login")

    //await page.getByPlaceholder("Enter Email").fill(testdata.Interests[0])

   // await page.getByPlaceholder("Enter Password").fill(testdata.password)

    //await page.waitForTimeout(2000)

  
    
//})