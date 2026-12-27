@mobile
Feature: Mobile app

  Scenario Outline: Maestro flow <flow> passes
    Then the Maestro flow "<flow>" passes

    Examples:
      | flow          |
      | contacts.yaml |
