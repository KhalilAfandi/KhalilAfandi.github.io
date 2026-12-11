# YOUR NAME | Personal Portfolio

Personal portfolio website for **SITE 1101: Principles of Information Systems** (Project 04).
Built with plain HTML, CSS, and vanilla JavaScript, tracked with Git, and hosted on GitHub Pages.

**Live site:** https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME/
(if the repository is named `YOUR_GITHUB_USERNAME.github.io`, the URL is https://YOUR_GITHUB_USERNAME.github.io)

## Pages

| Page | What it shows |
| --- | --- |
| `index.html` | Home: profile photo, short intro, quick links |
| `about.html` | Background, education timeline, skills, activities outside this course |
| `projects.html` | Project 1, Project 2 (Hour of Code), Project 3 (Robotics), with a ready-to-copy block for more |
| `resume.html` | Interactive quest-style resume (bonus feature) |

## Interactive resume

The resume is a five-quest path. Each quest stays locked until the one before it is done.
Answering its question correctly completes the quest, earns XP, and reveals that part of my story
(background, education, skills, projects, activities). Answering correctly on the first try earns bonus XP.
Reaching the final level shows links to the projects and this repository.

- **Reveal all** unlocks every quest at once, for quick review.
- **Reset and replay** clears progress and shuffles the answer order.
- Progress is saved in the browser with `localStorage`, and the page works with keyboard and screen readers.

## Folder structure

```
.
├── index.html
├── about.html
├── projects.html
├── resume.html
├── css/
│   ├── styles.css      # variables, reset, navbar, footer, layouts, responsive rules
│   └── gamified.css    # quest map, XP bar, and challenge styles for resume.html
├── js/
│   ├── main.js         # mobile menu, active link highlighting, footer year
│   └── gamified.js     # quest unlocking, XP and level logic, reset and reveal controls
├── assets/
│   └── images/         # profile photo and project images
└── README.md
```

## Projects included

- **Project 1:** [one-line description]
- **Project 2: Hour of Code:** [one-line description]
- **Project 3: Robotics:** [one-line description]

## Run locally

Open `index.html` in a browser, or use the Live Server extension in VS Code / Cursor.

## Built with AI

Developed with an AI coding assistant for SITE 1101. The full chat export is submitted with the project.
