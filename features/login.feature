Feature: Login

  Scenario: Login with valid credentials
    Given the user navigates to the login page
    When the user logs in with valid credentials
    Then the inventory page is displayed

  Scenario: Login with invalid credentials
    Given the user navigates to the login page
    When the user logs in with the following credentials
      | username | password |
      | random   | random   |
    Then the following error message is displayed in the login page
      """
      Username and password do not match any user in this service
      """
