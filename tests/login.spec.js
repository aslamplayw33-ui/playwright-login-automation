const{test,expect} = require("@playwright/test")
const data = require("../truetestdata.json")
test("Login page test", async({page})=>{
    // page visit
    await page.goto("https://the-internet.herokuapp.com/login")

    //title check
    await expect(page).toHaveTitle("The Internet")

    //filling username and password and login button click
    await page.locator("//input[@id='username']").fill(data.username)
    await page.locator("//input[@id='password']").fill(data.password)
    await page.locator("//i[@class='fa fa-2x fa-sign-in']").click()

    // verifying the navigarion
    await expect(page).toHaveURL("https://the-internet.herokuapp.com/secure")

    //login message varification
    const msg = await page.locator("//div[@id='flash']").textContent()
    expect (msg.includes("You logged into a secure area!")).toBeTruthy()

    //logout button visibality
    const logoutbtn = await page.locator("(//a[@class='button secondary radius'])[1]")
    expect(logoutbtn).toBeVisible()

    // logout varification
    await page.locator("//a[@class='button secondary radius']").click()
    await expect(page).toHaveURL("https://the-internet.herokuapp.com/login")

    //login button visibality
    const loginbtn = await page.locator("//i[@class='fa fa-2x fa-sign-in']")
    expect(loginbtn).toBeVisible()
})