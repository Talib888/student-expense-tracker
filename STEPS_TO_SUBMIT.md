# Lab Assignment 4 – Step-by-step guide (Roman Urdu + English)

Project: **Student Expense Tracker** (Node.js). Code, tests and pipeline are already written and tested.
Aap ko sirf neeche ke steps karne hain aur **screenshots** lene hain.

## Step 1 – Git repository (GitHub)
1. github.com par New repository banayein: `student-expense-tracker` (Public).
2. Is folder mein terminal kholein:
```bash
git init
git add .
git commit -m "Initial commit: expense tracker"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/student-expense-tracker.git
git push -u origin main
```
📸 Screenshot 1: GitHub repo page.

## Step 2 – AI code generation + refactor
Apne AI assistant (Claude / ChatGPT / Copilot) ko ye prompts dein aur har jawab ka **screenshot** lein:

| # | Prompt | Caption (example) |
|---|---|---|
| 2.1 | "Create a Node.js Express app for a student expense tracker with functions: validateExpense, addExpense, removeExpense, calculateTotal, filterByCategory, getCategorySummary, formatCurrency, plus REST API and a simple HTML page." | "AI generates the main application code." |
| 2.2 | "Refactor this function to improve readability and error handling: <paste OLD calculateTotal from REFACTOR.md>" | "AI refactors calculateTotal: adds input validation, uses reduce, fixes rounding." |

📸 Screenshots 2 & 3. (Before/after code is in `REFACTOR.md`.)

## Step 3 – Unit tests + test data
Prompt: *"Write Jest unit tests for these 7 functions covering normal, edge and invalid cases: <paste src/expenses.js>"*
Caption: "AI generates unit tests (normal, edge, invalid) with test data."
Phir chalayein: `npm test` → 📸 screenshot (21 tests passed, 100% coverage).

## Step 4 – CI/CD pipeline
Prompt: *"Write a GitHub Actions workflow for a Node.js project with lint, test, build and deploy to Render. Add npm caching and run tests in parallel on Node 18 and 20."*
Caption: "AI writes and optimises the pipeline (caching + parallel matrix jobs)."
File: `.github/workflows/ci-cd.yml`.
📸 Screenshot: AI chat + GitHub **Actions** tab showing green jobs.

## Step 5 – Deploy on Render (free)
1. render.com → sign up with GitHub → **New → Web Service** → select your repo.
2. Runtime: Node | Build Command: `npm ci && npm run build` | Start Command: `npm start` | Plan: Free.
3. Create service. Wait till "Live". Copy URL like `https://student-expense-tracker.onrender.com`.
4. Pipeline se deploy karwane ke liye: Render → Service → Settings → **Deploy Hook** copy karein, aur "Auto-Deploy" ko **Off** kar dein.
5. GitHub repo → Settings → Secrets and variables → Actions → New secret: name `RENDER_DEPLOY_HOOK_URL`, value = hook URL.
6. Koi chhota change push karein → Actions tab mein 4 jobs green hone chahiye.
7. `Deployment_URL.txt` mein apna live URL likhein, commit & push.
📸 Screenshots: Render "Live" status, browser mein live app, Actions success.

## Submission checklist
- [ ] GitHub repo link
- [ ] Screenshots with captions (Word/PDF)
- [ ] `Deployment_URL.txt` with live URL
- [ ] Tests passing + pipeline green

> Note: Render free plan par app 15 min idle rehne ke baad sleep ho jata hai; pehli request 30-60 sec le sakti hai. Submission se pehle URL khol kar check kar lein.
