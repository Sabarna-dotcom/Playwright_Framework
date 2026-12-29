Feature: PostgreSQL database connection demonstration

  # Illustrative only. This feature is not included in normal CI execution.
  # Configure a reachable PostgreSQL test database in .env before running it.

  Scenario: Execute a basic database connectivity query
    When I execute SQL statement "SELECT 1 AS result"
    Then the database result should contain "1" in column "result"
