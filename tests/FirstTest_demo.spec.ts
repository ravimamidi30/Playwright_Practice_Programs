import {test,expect} from '@playwright/test'

test('First Demo Test case', async({page})=>{
    await page.goto("https://www.google.com/")
    await expect(page.locator('#APjFqb')).toBeVisible()
    await page.waitForTimeout(2000)
    
})