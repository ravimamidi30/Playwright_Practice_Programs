const{expect}=require('@playwright/test')
class Homepage{

constructor(page)
{
    this.page=page
    this.menu="//img[@alt='menu']"
    this.signout="//button[normalize-space()='Sign out']"
    this.manageoption="//span[normalize-space()='Manage']"

}
     async Mangeoption()
     {
        await expect(this.page.locator(this.manageoption)).toBeVisible()
     }
     async LogoutApplication()
     {
            await this.page.click(this.menu)
            await this.page.click(this.signout)
     }

}
module.exports=Homepage