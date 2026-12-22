import {test,expect} from '@playwright/test'
import { getCellData } from '../Utils/Excelread'

test('Login using Excelread', async({page})=>{
const username=getCellData(2,1)
const password=getCellData(2,2)
await page.goto('https://www.saucedemo.com/')
const usernamefiled=page.locator("//input[@id='user-name']")
await usernamefiled.fill(username)
const passwordfiled=page.locator("//input[@id='password']")
await passwordfiled.fill(password)
const loginbutton=page.locator("//input[@id='login-button']")
await loginbutton.click()
})