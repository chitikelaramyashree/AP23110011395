# Notification System Design

## Approach

The main goal was to design a simple and clear notification system that prioritizes important notifications and displays them in an organized way.

---

## Step 1: Understanding the Problem

I first focused on understanding the requirements:

- Fetch notifications from the given API
- Prioritize them based on type
- Sort them by time
- Display them properly in the UI

Instead of overcomplicating, I decided to break the problem into smaller steps.

---

## Step 2: Data Handling

I started with fetching data from the API using the provided token.

After getting the data, I focused on how to process it:

- Each notification has a type and timestamp
- So I needed a sorting strategy

---

## Step 3: Sorting Strategy

I used a simple priority mapping:

- Placement → highest priority
- Result → medium
- Event → lowest

Then, within the same type, I sorted by timestamp (newest first).

This made sure that important and recent notifications come first.

---

## Step 4: Stage 1 Implementation

In Stage 1:

- I fetched the notifications
- Applied sorting logic
- Selected top 10 notifications

I also added logging to track API calls and errors, which helped in debugging.

---

## Step 5: UI Design (Stage 2)

For Stage 2, I focused on keeping the UI simple and functional.

I divided it into two main views:

- All Notifications → shows everything with filters and pagination
- Priority Notifications → shows top 10 sorted notifications

---

## Step 6: Features Added

- Filtering notifications by type
- Pagination for better readability
- Read vs unread distinction
- Responsive layout for different screen sizes

---

## Step 7: Design Choices

- Used React for modular structure
- Kept logic separate from UI for clarity
- Used simple sorting instead of complex algorithms
- Focused on readability and maintainability

---

## Step 8: Error Handling

- Used try-catch for API calls
- Checked response status before processing data
- Handled empty responses gracefully
