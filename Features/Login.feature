Feature:saucedemo login
@validlogin 
Scenario:successfull login with valid credentials
Given user is on login page.
When user enters username and password
And user clicks login button
Then user should see inventory page

