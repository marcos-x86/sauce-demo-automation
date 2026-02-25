Feature: Checkout

  Background: Login with valid credentials
    Given the user navigates to the login page
    When the user logs in with valid credentials
    Then the inventory page is displayed

  Scenario: Cart checkout
    When the user adds "Sauce Labs Backpack" product to the cart
    And the user clicks Cart button on Product page
    And the user clicks Checkout button on Your Cart page
    And the user enters the following information for checkout
      | firstname  | lastname | zip   |
      | Automation | Testing  | 00000 |
    And the user clicks Continue button on the Checkout page
    And the user clicks Finish button on the Checkout page
    Then the following success message appears to confirm Checkout completed
    """
    Thank you for your order!
    """

  Scenario: Cancel cart checkout
    When the user adds "Sauce Labs Backpack" product to the cart
    And the user clicks Cart button on Product page
    And the user clicks Checkout button on Your Cart page
    And the user clicks Cancel button on the Checkout page
    Then the Cart page is displayed
