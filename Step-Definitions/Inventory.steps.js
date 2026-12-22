import { Given,When,Then,setDefaultTimeout,Before,After,BeforeAll,AfterAll,BeforeStep,AfterStep,Status} from "@cucumber/cucumber";
import { chromium } from '@playwright/test'
import assert from 'assert'


setDefaultTimeout(30000)
let browser
let context
let page


BeforeAll(async function() {
 browser=await chromium.launch({headless:false,slowMo:300})   
})
AfterAll(async function() {
if(browser){
await browser.close
}    
})
Before(async function() {
context=await browser.newContext()
page=await context.newPage()  
})
After(async function(scnario){
try{
 if(scnario.result.status===Status.FAILED){
    const screenshot=await page.screenshot()
    this.attach(screenshot,'image/png')

 }
}
catch(err){ 
console.log('after hook error',err.message)
}
finally{
    if(context){
        await context.close()
    }
 }    
})
BeforeStep(async function(){
console.log('Steps Starting')    
})
AfterStep(async function(){
console.log('Steps Ending')   
})
Given('User is on application login page',async function(){
await page.goto('https://www.saucedemo.com/',{waitUntil:'load',timeout:30000})    
})
When('User logs in {String}and {String}',async function(username,password){
const usernamefiled=page.locator("// input[@id='user-name']")
await usernamefiled.fill(username)
const passwordfield=page.locator("//input[@id='password']")
await passwordfield.fill(password)
const loginbutton=page.locator("//input[@id='login-button']")
await loginbutton.click()    
})
Then('User should see {String}',async function(result) {
  if(result==='Inventory page'){
await page.waitForURL('**/inventory.html',{timeout:10000})
  }
  else if(result==='error message'){
    const error=await page.locator('[data-test="error"]').textcontent()
    assert.ok(error.includes('Epic sadface'))
  }

})
Then('Inventory item count should be {String}',async function(count){
    if(count==="0"){
        return
    }
    const items=await page.locator('.inventory_item_name').count()
    assert.strictEqual(items,Number(count))
})
