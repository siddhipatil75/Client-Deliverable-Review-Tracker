# Bug Report and Fix

## Bug Title

POST API returned 404 Not Found.

## Problem

While testing the application, the POST /api/submissions request returned 404 Not Found.

## Error

POST http://localhost:3000/api/submissions 404 (Not Found)

## Solution

Checked the server.js file and verified the API route registration. Corrected the server configuration and restarted the Node.js server.

## Result

The POST API started working successfully and returned a submission ID with Pending status.

## Conclusion

The issue was resolved, and the developer submission API worked successfully.
