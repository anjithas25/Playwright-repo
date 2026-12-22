import{test,expect} from '@playwright/test'
test('Statc visual testing', async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('saucedemo.png',{
    threshold:0.2  
    })
    
    })



//Assertion:- it is a validation using a keyword "expect"
/*Assertion methods
1) toBeVisible:- to check element is visible or not.
2) toHaveText:- to check text
3) toContainText:- to check the text partially
4) toBeEnabled:- to check the button is enabled
5) toHaveUrl:= to check url
6) toHaveTitle:- to check title

threshold- pixeel colour diffrnce tolerance
colour difference:

0.2-20%
0.1-10%

baseline screenshot: npx playwright test tests/StaticVisualTesting.spec.js --update-snashots
normal screenshot(noramal execution command):npx playwright test tests/StaticVisualTesting.spec.js

*/

