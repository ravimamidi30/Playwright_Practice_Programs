const{test,expect}=require('@playwright/test')
const LoginPage=require('../Pages/loginpage')
const Homepage=require('../Pages/Homepage')

test("Login Into Application Using POM",async function ({page}) {

    await page.goto("https://freelance-learn-automation.vercel.app/login");

     const loginPage=new LoginPage(page)

     await loginPage.LoginToApplication()

     const homepage=new Homepage(page)

     await homepage.Mangeoption()

     await homepage.LogoutApplication()

     await loginPage.VerifySignin()
})