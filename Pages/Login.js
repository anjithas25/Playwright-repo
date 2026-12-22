export class LoginPage{
constructor(page){
    this.page=page
    this.usernamefiled=page.locator("// input[@id='user-name']")
    this.passwordfield=page.locator("//input[@id='password']")
    this.loginbutton=page.locator("// input[@id='login-button']")
}
async navigateToApplication(){
await this.page.goto('https://www.saucedemo.com/')
}
async applicationLogin(username,password){
await this.usernamefiled.fill(username)
await this.passwordfield.fill(password)
await this.loginbutton.click()
}
}

/*^Pageclass functions:

1)locating elements
2)Actions of elements

->"page" : This keyword used to identify our tool it is a page by page testing thats why we mention Page.(To identify playwright tool )
->"this" : keyword is used to refer the current page. (To identify playwright tool)()

*/