# Notification System Design

## Overview

This project is about building a simple notification system using React. The main goal was to fetch notifications from an API, sort them based on priority, and display them properly in the UI.

---

## How it works

### 1. Fetching Data

- Notifications are fetched from the given API
- Authorization token is used in headers
- Data includes:
  - ID
  - Type (Placement, Result, Event)
  - Message
  - Timestamp

---

### 2. Sorting Logic

Notifications are sorted using two conditions:

- First by type priority:
  - Placement : highest priority
  - Result : medium
  - Event : lowest

- Then by timestamp:
  - Newer notifications come first

---

### 3. Stage 1

- Fetch notifications from API
- Sort them based on priority and time
- Return top 10 notifications
- Logging is added for debugging and tracking API calls

---

### 4. Stage 2

- Built a React UI to display notifications
- Created two pages:
  - All Notifications
  - Priority Notifications

- Added filtering by type
- Implemented pagination
- Highlighted unread vs read notifications
- Made the UI responsive for different screen sizes

---

## Components Used

- Notification Card : shows each notification
- Pages:
  - AllNotifications.jsx
  - PriorityNotifications.jsx

---

## Logging

- Custom logging function is used
- Sends logs to external logging API
- Helps in tracking API calls and errors

---

## Error Handling

- Handled API failures using try-catch
- Checked response status before using data
- Returned empty list if no notifications found
