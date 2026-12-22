# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.js >> verify user login with valid credentials
- Location: tests\Login.spec.js:6:6

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.saucedemo.com/
Call log:
  - navigating to "https://www.saucedemo.com/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Press space to play" [level=1] [ref=e6]
    - generic [ref=e7]:
      - paragraph [ref=e8]: "Try:"
      - list [ref=e9]:
        - listitem [ref=e10]: Checking the network cables, modem and router
        - listitem [ref=e11]: Reconnecting to Wi-Fi
        - listitem [ref=e12]:
          - link "Running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e14]: ERR_INTERNET_DISCONNECTED
  - application "Dino game, press space to play" [ref=e16]
```

# Test source

```ts
  1  | export class LoginPage{
  2  | constructor(page){
  3  |     this.page=page
  4  |     this.usernamefiled=page.locator("// input[@id='user-name']")
  5  |     this.passwordfield=page.locator("//input[@id='password']")
  6  |     this.loginbutton=page.locator("// input[@id='login-button']")
  7  | }
  8  | async navigateToApplication(){
> 9  | await this.page.goto('https://www.saucedemo.com/')
     |                 ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.saucedemo.com/
  10 | }
  11 | async applicationLogin(username,password){
  12 | await this.usernamefiled.fill(username)
  13 | await this.passwordfield.fill(password)
  14 | await this.loginbutton.click()
  15 | }
  16 | }
  17 | 
  18 | /*^Pageclass functions:
  19 | 
  20 | 1)locating elements
  21 | 2)Actions of elements
  22 | 
  23 | ->"page" : This keyword used to identify our tool it is a page by page testing thats why we mention Page.(To identify playwright tool )
  24 | ->"this" : keyword is used to refer the current page. (To identify playwright tool)()
  25 | 
  26 | */
```