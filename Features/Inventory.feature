Feature: Inventory page

Scenario: Verify inventory item count for different users

Given User is on application login page
When User logs in "<Username>" and "<Password>"
Then User should see "<result>"
And Inventory item count should be "<count>"  


Examples:
    | Username        | Password      | result          | count |
    | standard_user   | secret_sauce  | Inventory page  | 6     |
    | locked_out_user | secret_sauce  | Error msg       | 0     |
    | problem_user    | secret_sauce  | Inventory page  | 6     |