const{test,expect}=require("@playwright/test")

test("Handle Alert box",async function ({page}) {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on('dialog',async function (d) {

        expect(d.type()).toContain("alert")

        expect(d.message()).toContain("I am a JS Alert")

        await d.accept()
        
    })

    

    await page.locator("button[onclick='jsAlert()']").click()
    
})

test("Handle Confirm box",async function ({page}) {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on('dialog',async function (dw) {

        expect(dw.type()).toContain("confirm")

        expect(dw.message()).toContain("I am a JS Confirm")

        await dw.dismiss()
        
    })

    

    await page.locator("button[onclick='jsConfirm()']").click()
    
})

test("Handle Promt box",async function ({page}) {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on('dialog',async function (dp) {

        expect(dp.type()).toContain("prompt")

        expect(dp.message()).toContain("I am a JS prompt")

        await dp.accept("ravi")
        
    })

    await page.locator("button[onclick='jsPrompt()']").click()
    
})