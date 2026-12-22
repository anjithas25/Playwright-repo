import {test,expect} from '@playwright/test'
test('Calender validation iN Playwright', async({page})=>{
await page.goto('https://selenium.qabible.in/date-picker.php') 
const dateinput=page.locator("//input[@id='single-input-field']")
await dateinput.click()
const targetyear=1997
await expect(page.locator('.datepicker-dropdown')).toBeVisible()
const switchbutton=page.locator('.datepicker-switch:visible')
await switchbutton.click()
await switchbutton.click()
let attempt=10
while(attempt --){
const decadeText=await switchbutton.innerText()
const startyear=parseInt(decadeText.split('-')[0].trim())
if(targetyear>=startyear && targetyear<=startyear+9) break
await page.locator('.prev:visible').click()
}
await page.locator('.year:visible').filter({hasText:"1997"}).click()
await page.locator('.month:visible').filter({hasText:"Jan"}).click()
await page.locator('.day:not(.old):not(.new)',{hasText:/^13$/}).click()
const showdate=page.locator("//button[@id='button-one']")
showdate.click()
})





