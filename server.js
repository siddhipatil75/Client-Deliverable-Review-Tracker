
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connect to SQLite database
const dbPath = path.join(__dirname, 'database', 'tracker.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Database connection error:', err.message);
    } else {
        console.log('Connected to SQLite database!');
    }
});

// Create submissions table
db.run(`
    CREATE TABLE IF NOT EXISTS submissions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        project_title TEXT NOT NULL,
        github_url TEXT NOT NULL,
        summary TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'Pending',
        feedback TEXT DEFAULT '',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`, (err) => {

    if (err) {
        console.error('Table creation error:', err.message);
        return;
    }

    console.log('Submissions table ready!');

    // API 1: Create a new submission
    app.post('/api/submissions', (req, res) => {

        const { project_title, github_url, summary } = req.body;

        // Validate required fields
        if (
            typeof project_title !== 'string' ||
            typeof github_url !== 'string' ||
            typeof summary !== 'string' ||
            !project_title.trim() ||
            !github_url.trim() ||
            !summary.trim()
        ) {
            return res.status(400).json({
                error: 'All fields are required.'
            });
        }

        // Validate GitHub repository URL
        let parsedUrl;

        try {
            parsedUrl = new URL(github_url.trim());
        } catch (error) {
            return res.status(400).json({
                error: 'Please enter a valid GitHub repository URL.'
            });
        }

        const parts = parsedUrl.pathname.split('/').filter(Boolean);

        if (
            parsedUrl.protocol !== 'https:' ||
            parsedUrl.hostname !== 'github.com' ||
            parsedUrl.username ||
            parsedUrl.password ||
            parts.length !== 2 ||
            parts.some(part => part === '.' || part === '..')
        ) {
            return res.status(400).json({
                error: 'Enter a valid GitHub repository URL, such as https://github.com/username/repository'
            });
        }

        // Save submission in SQLite
        const sql = `
            INSERT INTO submissions
            (project_title, github_url, summary, status)
            VALUES (?, ?, ?, 'Pending')
        `;

        db.run(
            sql,
            [
                project_title.trim(),
                parsedUrl.href.replace(/\/$/, ''),
                summary.trim()
            ],
            function (err) {

                if (err) {
                    return res.status(500).json({
                        error: 'Unable to save submission.'
                    });
                }

                res.status(201).json({
                    message: 'Submission created successfully!',
                    id: this.lastID,
                    status: 'Pending'
                });
            }
        );
    });

    // API 2: Get all submissions
    app.get('/api/submissions', (req, res) => {

        const sql = `
            SELECT * FROM submissions
            ORDER BY id DESC
        `;

        db.all(sql, [], (err, rows) => {

            if (err) {
                return res.status(500).json({
                    error: 'Unable to retrieve submissions.'
                });
            }

            res.json(rows);
        });
    });

    // API 3: Review a submission
    app.patch('/api/submissions/:id/review', (req, res) => {

        const id = Number(req.params.id);
        const { status, feedback } = req.body;

        // Validate submission ID
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'Invalid submission ID.'
            });
        }

        // Validate review status
        if (
            status !== 'Approved' &&
            status !== 'Changes Requested'
        ) {
            return res.status(400).json({
                error: 'Status must be Approved or Changes Requested.'
            });
        }

        // Feedback is compulsory when requesting changes
        if (
            status === 'Changes Requested' &&
            (typeof feedback !== 'string' || !feedback.trim())
        ) {
            return res.status(400).json({
                error: 'Feedback is required when requesting changes.'
            });
        }

        // Feedback is optional for approval
        if (
            feedback !== undefined &&
            typeof feedback !== 'string'
        ) {
            return res.status(400).json({
                error: 'Feedback must be text.'
            });
        }

        const reviewFeedback = feedback ? feedback.trim() : '';

        const sql = `
            UPDATE submissions
            SET status = ?, feedback = ?
            WHERE id = ?
        `;

        db.run(
            sql,
            [status, reviewFeedback, id],
            function (err) {

                if (err) {
                    return res.status(500).json({
                        error: 'Unable to update review.'
                    });
                }

                if (this.changes === 0) {
                    return res.status(404).json({
                        error: 'Submission not found.'
                    });
                }

                res.json({
                    message: 'Review updated successfully!',
                    id: id,
                    status: status,
                    feedback: reviewFeedback
                });
            }
        );
    });

    // Health check
    app.get('/api/health', (req, res) => {
        res.json({
            message: 'Client Deliverable Review Tracker is running!'
        });
    });

    // Start server
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});
