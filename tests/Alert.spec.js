import {test,expect} from '@playwright/test'
test('Alert iN Playwright', async({page})=>{
await page.goto('https://selenium.qabible.in/javascript-alert.php')
page.on('dialog',async dialog=>{
expect(dialog.message()).toBe('I am a Javascript alert box!')
await dialog.accept()
})
await page.locator("//button[@class='btn btn-success']").click()
})

//if a dialog box contains ok button ,use accept(),if contains a cancel button use dismiss()

//End TO End Testing :- automating the complete user journey.