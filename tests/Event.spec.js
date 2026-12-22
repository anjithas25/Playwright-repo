import {test} from '@playwright/test'
test('Handling mouse hover in playwright', async({page})=>{
    await page.goto('https://selenium.qabible.in/')
    //await page.locator('#others').hover()
    const hover1=page.locator('#others')
    await hover1.hover()
})