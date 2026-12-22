import{test} from '@playwright/test'
test('Browser context playwright test',async({browser})=>{
const context=await browser.newContext()
const page=await context.newPage()
await page.goto('https://selenium.qabible.in/')
})




test.only('Page fixture test usage',async({page})=>{
await page.goto('https://selenium.qabible.in/')
})




/*fixture(pre defined)
1)Browser:-is used to create a browser instance.
2)Context:-is used to create an incoginto window.
3)Page   :-is used to create a single browser tab.
4)Request:-is used to handle API request.
*/