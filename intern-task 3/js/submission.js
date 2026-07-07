function formatDate(dateString) {
    return new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeStyle: "short"
    }).format(new Date(dateString));
}

function createSubmissionCard(submission, index) {
    const card = document.createElement("article");
    card.className = "submission-card";

    const header = document.createElement("header");
    const heading = document.createElement("h3");
    const time = document.createElement("time");

    heading.textContent = submission.name || `Submission ${index + 1}`;
    time.dateTime = submission.createdAt;
    time.textContent = submission.createdAt ? formatDate(submission.createdAt) : "No date";

    header.append(heading, time);

    const meta = document.createElement("div");
    meta.className = "submission-meta";

    const email = document.createElement("span");
    email.textContent = submission.email || "No email";

    const number = document.createElement("span");
    number.textContent = `#${index + 1}`;

    meta.append(email, number);

    const message = document.createElement("p");
    message.className = "submission-message";
    message.textContent = submission.message || "No message";

    card.append(header, meta, message);
    return card;
}

function renderSubmissions() {
    const list = document.querySelector("#submissionList");
    const emptyState = document.querySelector("#emptyState");
    const count = document.querySelector("#submissionCount");
    const clearButton = document.querySelector("#clearSubmissions");
    const submissions = getSubmissions();

    list.innerHTML = "";
    count.textContent = `${submissions.length} ${submissions.length === 1 ? "submission" : "submissions"}`;
    emptyState.style.display = submissions.length ? "none" : "block";
    clearButton.disabled = submissions.length === 0;

    submissions.forEach((submission, index) => {
        list.appendChild(createSubmissionCard(submission, index));
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const clearButton = document.querySelector("#clearSubmissions");

    renderSubmissions();

    clearButton.addEventListener("click", () => {
        const submissions = getSubmissions();

        if (!submissions.length) {
            return;
        }

        if (confirm("Clear all saved submissions?")) {
            saveSubmissions([]);
            renderSubmissions();
        }
    });
});
