const{test,expect} = require("@playwright/test")
const data = require("../truetestdata.json")
test("empty username",async({page})=>{
    // page visit
    await page.goto("https://the-internet.herokuapp.com/login")

    //filling username and password and login button click
    await page.locator("//input[@id='username']").fill("")
    await page.locator("//input[@id='password']").fill(data.password)
    await page.locator("//i[@class='fa fa-2x fa-sign-in']").click()

    // username varification
    const err = await page.locator("//div[@id='flash']").textContent()
    expect(err).toContain("username is invalid")
})

test("empty password",async({page})=>{
    // page visit
    await page.goto("https://the-internet.herokuapp.com/login")

    //filling username and password and login button click
    await page.locator("//input[@id='username']").fill(data.username)
    await page.locator("//input[@id='password']").fill("")
    await page.locator("//i[@class='fa fa-2x fa-sign-in']").click()

    // username varification
    const err = await page.locator("//div[@id='flash']").textContent()
    expect(err).toContain("password is invalid")
})