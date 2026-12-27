@api @smoke
Feature: Product API

  Scenario: A product returns its own id
    When product 1 is requested
    Then the status is 200
    And the product id is 1
