/*Locaters:-is used to locate a web development
inspect from site window called -DOM structure/window(document object model)
anglebracket section called -tag(all htm code starts from these tag)
attributes- type,class and id these are called attributes{before =}
attribute vales-after '=' values

1)id locator:
2)class locator:
3)xpath locator :2 types
  a)absolute xpath   :/html/body/section/div/div/div[2]/div[1]/div/div[2]/form/button(it will show complete node (from starting node to end element))
  b)relative xpath(commontly used xpath)(there is no any specified attributes we can choose any attributes..commonly we used  id attribute.)
    syntax:
    //tagname[@attribute='attributevalue']


  "ARIA application(accessible rich internet appication)" 

  Two special methods:

  1)fill():used to give value in the input filed
  2)click():used to click buttons
  3)nth():used to give curresponding index.

  Two special Locators: 

  Maintly two special locators are commonly used in playwright such as:

  1)getByRole
  2)getByText



*/

import{test} from '@playwright/test'
test('Locators in playwright',async({page})=>{
await page.goto('https://selenium.qabible.in/simple-form-demo.php')
const messagebox=page.locator('#single-input-field')//id locator-#
const messagebox2=page.locator('.form-control')//class locator-.
const showmessage=page.locator("//button[@id='button-one']")//relative textpath
const gettotal=page.locator("//button[text()='Get Total']")//relative textpath with text
})

test('Special locators in playwright',async({page})=>{
  await page.goto('https://groceryapp.uniqassosiates.com/admin/login')
  const usernamefield=page.locator("//input[@name='username']")
  await usernamefield.fill('admin')
  const passwordfield=page.locator("//input[@name='password']")
  await passwordfield.fill('admin')
  const SignIn=page.locator("//button[text()='Sign In']")
  await SignIn.click()
  await page.goto('https://groceryapp.uniqassosiates.com/admin/list-admin')
  //await page.getByRole('button').nth(0).click()/await page.getByRole('button').first.click()/await page.getByRole('button').last.click()
  await page.getByText('Active').nth(1).click()


})

//console1.log("********myself with placeholder attribute*********")


test('dyt',async ({page})=>{
await page.goto('https://groceryapp.uniqassosiates.com/admin/login')
const usernamefieldx=page.locator("//input[@placeholder='Username']")
await usernamefieldx.fill('admin')
const passwordfieldy=page.locator("//input[@placeholder='Password']")
await passwordfieldy.fill('admin')
const signinb=page.locator("//button[text()='Sign In']")
await signinb.click()
})

 
