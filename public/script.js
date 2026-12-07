
const form = document.getElementById('submissionForm');
const message = document.getElementById('message');

form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const projectTitle = document.getElementById('projectTitle').value.trim();
    const githubUrl = document.getElementById('githubUrl').value.trim();
    const summary = document.getElementById('summary').value.trim();

    message.textContent = 'Submitting...';

    try {
        const response = await fetch('/api/submissions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                project_title: projectTitle,
                github_url: githubUrl,
                summary: summary
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Submission failed');
        }

        message.textContent =
            'Success! Your project was submitted. Submission ID: ' + result.id;

        message.style.color = 'green';

        form.reset();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = 'red';
    }
});
