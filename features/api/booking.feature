Feature: Restful Booker API

  Scenario: Retrieve the booking identifier list
    When I retrieve the booking list
    Then the API response status should be 200
    And the response body should be a JSON array

  Scenario: Create a booking and retrieve its details
    Given a new booking payload
    When I create the booking
    Then the API response status should be 200
    And the create response should contain a booking identifier
    When I retrieve the created booking
    Then the API response status should be 200
    And the retrieved booking should match the submitted details

  Scenario: Update a booking using API authentication
    Given a new booking payload
    When I create the booking
    Then the API response status should be 200
    And I authenticate with the demo API account
    When I update the created booking
    Then the API response status should be 200
    When I retrieve the created booking
    Then the updated booking first name should be "Updated"
