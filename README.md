# QuizMaster

QuizMaster is a polished, responsive online quiz experience built entirely with HTML5, CSS3, and vanilla JavaScript. It runs locally with no backend or external database.

## Features

- Six quiz categories with five questions each
- 15-second countdown for every question
- Answer selection, submission feedback, explanations, and answer review
- Final score, correctness breakdown, unanswered count, percentage, and time taken
- Restartable quizzes and exit confirmation
- Local quiz history and local demo leaderboard
- Demo login/sign-up forms with browser-based display names
- Light and dark themes stored in LocalStorage
- Responsive, accessible navigation and layouts

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript ES6+
- Browser LocalStorage

## Folder Structure

```text
quizmaster/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── questions.js
│   ├── quiz.js
│   ├── results.js
│   └── storage.js
└── assets/
    └── images/
```

## Run Locally

From the project directory:

```bash
python3 -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

On Windows PowerShell, `python -m http.server 5500` is also supported if `python3` is unavailable.

## Run with Docker

Build the QuizMaster image:

```bash
docker build -t quizmaster:latest .
```

Run it with Nginx:

```bash
docker run --rm -p 8080:80 --name quizmaster quizmaster:latest
```

Open `http://localhost:8080`.

Stop the container with:

```bash
docker stop quizmaster
```

## How the Quiz Works

Question data is stored in `js/questions.js`, browser persistence is handled by `js/storage.js`, question flow is managed by `js/quiz.js`, final results are processed by `js/results.js`, and navigation/page presentation is handled by `js/app.js`.

Each answer is immutable after submission. When the 15-second timer expires, the question is marked unanswered and the correct answer is shown. Completed quiz data is saved locally.

## Demo Authentication and Leaderboard

Authentication is intentionally a frontend demo only. It validates form input and remembers a display name locally; it does not provide real accounts or server-side security.

The leaderboard combines sample demo entries with completed local quiz results. It is not a shared online leaderboard.

## Future Improvements

- Real account authentication and database-backed scores
- Expanded question bank and dynamic difficulty levels
- Quiz sharing and multiplayer modes
- Audio, keyboard shortcuts, and detailed analytics

## Future DevOps Integration

The structure is suitable for later Git and GitHub version control, Nginx static hosting, Docker packaging, GitHub Actions testing, Trivy scanning, and CI/CD deployment.
