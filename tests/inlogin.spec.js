const{test,expect} = require("@playwright/test")
const data = require("../testdata.json")

test("login test with invalid username", async({page})=>{
    // page visit
    await page.goto("https://the-internet.herokuapp.com/login")

    //filling username and password and login button click
    await page.locator("//input[@id='username']").fill(data.username)
    await page.locator("//input[@id='password']").fill(data.password)
    await page.locator("//i[@class='fa fa-2x fa-sign-in']").click()

    // verifying the navigarion
    await expect(page).toHaveURL("https://the-internet.herokuapp.com/secure")
})