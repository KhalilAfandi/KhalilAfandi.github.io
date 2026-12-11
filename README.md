# Khalil Afandi | Personal Portfolio

Personal portfolio of Khalil Afandi, a first-year Computer Science student at ADA University in Baku, Azerbaijan.
Built for **SITE 1101: Principles of Information Systems** (Project 04).
Built with plain HTML, CSS, and vanilla JavaScript, tracked with Git, and hosted on GitHub Pages.

**Live site:** https://KhalilAfandi.github.io

**Repository:** https://github.com/KhalilAfandi/KhalilAfandi.github.io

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

- **Project 1: First Course Project:** my first graded project at ADA University and the start of my test-as-you-go habit.
- **Project 2: Hour of Code:** an Hour of Code activity covering sequencing, loops, conditionals, and debugging.
- **Project 3: Robotics:** a line-following robot programmed and tested with a student team in the university robotics lab.

## Run locally

Open `index.html` in a browser, or use the Live Server extension in VS Code / Cursor.

## Built with AI

Developed with an AI coding assistant for SITE 1101. The full chat export is submitted with the project.
