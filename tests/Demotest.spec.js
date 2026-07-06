const{test,expect}=require('@playwright/test')

test("FirstTest",async function name({page}) {

    expect(12).toBe(12)
     
})

test("SecondTest",async function name({page}) {

    expect("Ravi Shankar").toContain("Ravi")
     
})

test("ThirdTest",async function name({page}) {

    expect(100).toBe(100)
     
})
test("FourthTest",async function name({page}) {

    expect(true).toBeTruthy
     
})
test("FifthTest",async function name({page}) {

    expect(false).toBeFalsy
     
})