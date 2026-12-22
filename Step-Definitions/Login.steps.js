import { Given,When,Then,setDefaultTimeout} from '@cucumber/cucumber'
import { chromium } from '@playwright/test'
import assert from 'assert'
setDefaultTimeout(30000)
let browser,page
Given('user is on login page.',async function(){
    browser=await chromium.launch({headless:false,slowMo:1000})
    page=await browser.newPage()
await page.goto('https://www.saucedemo.com/')
})
When ('user enters username and password',async function(){
const usernamefiled=page.locator("// input[@id='user-name']")
await usernamefiled.fill('standard_user')
const passwordfield=page.locator("//input[@id='password']")
await passwordfield.fill('secret_sauce')      
})
When ('user clicks login button',async function(){
 const loginbutton=page.locator("//input[@id='login-button']")
 await loginbutton.click()   
})

Then('user should see inventory page',async function(){
assert(await page.url().includes('https://www.saucedemo.com/inventory.html'))
await browser.close()
})