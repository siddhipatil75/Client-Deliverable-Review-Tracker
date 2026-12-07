# Client Deliverable Review Tracker

## Project Description

The Client Deliverable Review Tracker is a web application that helps developers submit project details and allows reviewers to review submissions, approve projects, or request changes with feedback.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- SQLite
- Git and GitHub

## Features

- Developer project submission form
- GitHub repository URL validation
- Save project submissions in SQLite
- Reviewer dashboard
- Approve project submissions
- Request changes with feedback
- Display submission status and feedback
- Store records permanently in the database

## Installation and Setup

### 1. Clone the repository

git clone https://github.com/siddhipatil75/Client-Deliverable-Review-Tracker.git

### 2. Open the project folder

cd Client-Deliverable-Review-Tracker

### 3. Install dependencies

npm install

### 4. Start the application

npm start

### 5. Open the Developer Page

http://localhost:3000

### 6. Open the Reviewer Dashboard

http://localhost:3000/reviewer.html

## API Endpoints

1. POST /api/submissions - Create a submission
2. GET /api/submissions - Get all submissions
3. PATCH /api/submissions/:id/review - Update review status and feedback

## Testing

Refer to TEST_LOG.md for test cases and results.

## Bug Fix

Refer to BUG_FIX.md for the bug report and solution.

## GitHub Repository

https://github.com/siddhipatil75/Client-Deliverable-Review-Tracker
