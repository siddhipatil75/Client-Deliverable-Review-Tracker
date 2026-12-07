# Client Deliverable Review Tracker - Test Log

## Test 1: Create Submission

Action: Submit a project using a valid GitHub URL.
Expected: Submission should be saved successfully.
Actual Result: Submission created successfully with ID 1 and Pending status.
Status: PASS

## Test 2: Get All Submissions

Action: Call GET /api/submissions.
Expected: All saved submissions should be displayed.
Actual Result: Submission data was returned.
Status: PASS

## Test 3: Approve Submission

Action: Change status to Approved.
Expected: Review should be saved.
Actual Result: Status changed to Approved with feedback.
Status: PASS

## Test 4: Missing Feedback

Action: Request Changes with empty feedback.
Expected: Server should reject the request with status 400.
Actual Result: Feedback required error was returned.
Status: PASS

## Test 5: Request Changes

Action: Request changes with feedback.
Expected: Status and feedback should be saved.
Actual Result: Status changed to Changes Requested.
Status: PASS

## Test 6: Invalid GitHub URL

Action: Submit an invalid GitHub URL.
Expected: Server should reject the URL.
Actual Result: Update after testing.
Status: NOT VERIFIED

## Test 7: Database Persistence

Action: Restart the server and check previous records.
Expected: Previous submissions should remain available.
Actual Result: Update after testing.
Status: NOT VERIFIED
