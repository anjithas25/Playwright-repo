import {test} from '@playwright/test'
test.only('Handling Dropdowns in playwright', async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const dropdown1=page.locator('#dropdowm-menu-1')
    //await dropdown1.selectOption({index:1})  //DROPDOWN can be selectd by using 3 ways with select(): 1) index,value & label with select()
    //await dropdown1.selectOption({value:'python'})
    await dropdown1.selectOption({label:'SQL'})
  
  })




test('Handling checkbox in playwright', async({page})=>{
await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
const checkbox1=page.locator("//input[@value='option-2']")
await checkbox1.check()
//or await checkbox1.click()
await checkbox1.uncheck()
})

test('Handling radiobuttons in playwright',async({page})=>{
  await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
  const radiobutton1=page.locator("//input[@value='green']")
  await radiobutton1.click()

})



