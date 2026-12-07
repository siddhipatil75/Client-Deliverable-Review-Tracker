
const submissionsList = document.getElementById('submissionsList');
const reviewerMessage = document.getElementById('reviewerMessage');

// Get all submissions from the backend
async function loadSubmissions() {
    try {
        const response = await fetch('/api/submissions');
        const submissions = await response.json();

        if (!response.ok) {
            throw new Error(submissions.error || 'Unable to load submissions');
        }

        submissionsList.innerHTML = '';

        if (submissions.length === 0) {
            submissionsList.innerHTML = '<p>No submissions available.</p>';
            return;
        }

        submissions.forEach(submission => {
            const card = document.createElement('div');
            card.className = 'submission-card';

            const title = document.createElement('h2');
            title.textContent = submission.project_title;

            const link = document.createElement('a');
            link.href = submission.github_url;
            link.textContent = 'View GitHub Repository';
            link.target = '_blank';
            link.rel = 'noopener noreferrer';

            const summary = document.createElement('p');
            summary.textContent = submission.summary;

            const status = document.createElement('p');
            status.textContent = 'Status: ' + submission.status;

            const feedback = document.createElement('p');
            feedback.textContent = 'Feedback: ' + (submission.feedback || 'No feedback yet');

            const feedbackInput = document.createElement('textarea');
            feedbackInput.placeholder = 'Enter feedback for the developer';

            const approveButton = document.createElement('button');
            approveButton.textContent = 'Approve';
            approveButton.onclick = () => reviewSubmission(
                submission.id,
                'Approved',
                feedbackInput.value
            );

            const changesButton = document.createElement('button');
            changesButton.textContent = 'Request Changes';
            changesButton.onclick = () => reviewSubmission(
                submission.id,
                'Changes Requested',
                feedbackInput.value
            );

            card.append(
                title,
                link,
                summary,
                status,
                feedback,
                feedbackInput,
                approveButton,
                changesButton
            );

            submissionsList.appendChild(card);
        });

    } catch (error) {
        reviewerMessage.textContent = error.message;
    }
}

// Send review to backend
async function reviewSubmission(id, status, feedback) {
    try {
        const response = await fetch(`/api/submissions/${id}/review`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                status: status,
                feedback: feedback
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Review failed');
        }

        reviewerMessage.textContent = result.message;
        loadSubmissions();

    } catch (error) {
        reviewerMessage.textContent = error.message;
    }
}

// Load submissions when page opens
loadSubmissions();
