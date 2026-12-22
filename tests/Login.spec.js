import {test} from '@playwright/test'
import { LoginPage } from '../Pages/Login'
import testData from '../Utils/testDataCredentials.json' with {type:'json'}


test.only('verify user login with valid credentials', async({page})=>{
//await page.goto('https://www.saucedemo.com/')
//const usernamefiled=page.locator("// input[@id='user-name']")
//await usernamefiled.fill('standard_user')
//const passwordfield=page.locator("//input[@id='password']")
//await passwordfield.fill('secret_sauce')
//const loginbutton=page.locator("// input[@id='login-button']")
//await loginbutton.click()
const username=testData.validUserName
const password=testData.validPassword
const login=new LoginPage(page)
//this is known as object creation.
await login.navigateToApplication()
await login.applicationLogin(username,password)
})

console.log('*************INVALID***************')

test('verify user login with invalid credentials',async ({page})=>{


const username=testData.invaliUsername
const password=testData.invalidPassword
const login=new LoginPage(page)
await login.navigateToApplication()
await login.applicationLogin(username,password)

})

console.log('*************INVALID***************')

test('verify user login with valid username & invalid password',async ({page})=>{


const username=testData.validUserName
const password=testData.invalidPassword
const login=new LoginPage(page)
await login.navigateToApplication()
await login.applicationLogin(username,password)
})

console.log('*************INVALID***************')

test('verify user login with invalid username & valid password',async ({page})=>{


const username=testData.invalidUserName
const password=testData.validPassword
const login=new LoginPage(page)
await login.navigateToApplication()
await login.applicationLogin(username,password)
})



//page obeject model[pom]: it is a page dessgining techniques.
/*
^Testfiles functions: Testfiles only perform 2 functions

1)function calling
2)inputing of values

^Pageclass functions:

1)locating of elements
2)Actions of elements
*/

