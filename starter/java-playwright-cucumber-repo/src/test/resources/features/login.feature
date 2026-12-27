@web @smoke
Feature: Login

  Scenario: A valid user sees the products
    Given the login page is open
    When the user logs in as "standard_user"
    Then the product list is visible

  Scenario: A locked user sees a clear message
    Given the login page is open
    When the user logs in as "locked_out_user"
    Then the message "this user has been locked out" is visible
