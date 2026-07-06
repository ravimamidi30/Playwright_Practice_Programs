const{expect}=require("@playwright/test")
class LoginPage
{

       constructor(page)
       {
         this.page=page
         this.header="//h2[normalize-space()='Sign In']"
         this.username="#email1"
         this.password="//input[@name='password1']"
         this.logininbutton="//button[@class='submit-btn']"

       }


       async LoginToApplication()
       {
           await this.page.fill(this.username,"admin@email.com")
           await this.page.fill(this.password,"admin@123")
           await this.page.click(this.logininbutton)
       }

       async VerifySignin()
       {
           await expect(this.page.locator(this.header)).toBeVisible
       }
       
}

module.exports=LoginPage;