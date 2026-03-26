# Bash Scripting Quiz App

This is a modern, responsive single-page web application to quiz yourself on Bash scripting. It utilizes vanilla HTML, CSS, and JS with a beautifully designed glassmorphism UI.

## How to Deploy on Vercel

Since this directory is entirely self-contained, deploying it to Vercel is incredibly simple:

### Option 1: Vercel CLI (Quickest)
1. Install the Vercel CLI via npm:
   ```bash
   npm i -g vercel
   ```
2. Navigate into this exact directory from your terminal:
   ```bash
   cd /home/syedathersaeed/Downloads/Classes/4.2/CP367/quiz3_practise/quiz-app
   ```
3. Run the following command and follow the prompts:
   ```bash
   vercel
   ```

### Option 2: GitHub Integration
1. Initialize a new Git repository **inside this folder** (`quiz-app`).
2. Push this folder's contents as a repository to GitHub.
3. Go to [Vercel](https://vercel.com/new), select "Add New Project", and import your new GitHub repository. Vercel will automatically recognize it as a static deployment and instantly push it live.

## Included Files
- `index.html` — The main interface.
- `style.css` — Modern styling via CSS variables and backdrop-filter.
- `script.js` — Core functionality managing state and events.
- `data.js` — The 50 parsed quiz questions and options.
- `vercel.json` — Pre-configured settings to enable clean URLs for Vercel.
