import{test,expect} from '@playwright/test'
test('DynamicVisualTesting', async({page})=>{
await page.goto('https://selenium.qabible.in/')
await page.waitForLoadState('networkidle')
await page.locator('.carousel').evaluate((element)=>{         //Hiding moving img/sliders
    element.style.display='none' 
})
await expect(page).toHaveScreenshot('obsqura.png',{
    threshold:0.2  
})

})


//carousel: here it is commnon class for banners and the sliders...this class is  used for creating sliders and  banners of the applications.

