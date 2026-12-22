import {test} from '@playwright/test'
test('Handling Multiple Windows in Playwright', async({page,context})=>{
await page.goto('https://demo.guru99.com/popup.php')
const popup=context.waitForEvent('page')
await page.locator("//a[text()='Click Here']").click()
const newpopup=await popup
await newpopup.waitForLoadState()
await newpopup.locator("//input[@name='emailid']").fill('anjithashaji46@gmail.com')
await newpopup.locator("//input[@name='btnLogin']").click()


})