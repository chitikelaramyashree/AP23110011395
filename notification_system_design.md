# Notification System Design

## Overview

This system fetches notifications from an external API, prioritizes them, and returns the top 10 notifications based on defined rules.

## Approach

1. Fetch notifications from the API using an authenticated request.
2. Sort notifications based on:
   - Priority: Placement > Result > Event
   - Timestamp: Latest first
3. Extract the top 10 notifications after sorting.

## Sorting Logic

- A priority map is used:
  - Placement → highest priority
  - Result → medium priority
  - Event → lowest priority
- If two notifications have the same type, they are sorted by timestamp (newest first).

## Logging Middleware

- A reusable logging function is implemented.
- Logs are sent to the logging API for:
  - API requests
  - Errors
  - Processing steps
- Ensures traceability and debugging support.
