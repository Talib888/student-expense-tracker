# Student Expense Tracker

A small Node.js + Express web app to add, list and delete daily expenses and see the total.
Built for **Lab Assignment 4 (CSE325 SC&D)** using an AI code assistant.

## Run locally
```bash
npm install
npm start        # open http://localhost:3000
npm run lint
npm test
npm run build
```

## API
| Method | URL | Purpose |
|---|---|---|
| GET | /health | health check |
| GET | /api/expenses | list + total + category summary |
| POST | /api/expenses | add `{title, amount, category}` |
| DELETE | /api/expenses/:id | delete one |

## CI/CD (GitHub Actions)
`lint → test (Node 18 & 20 in parallel) → build → deploy (Render)`. See `.github/workflows/ci-cd.yml`.

Live URL: see `Deployment_URL.txt`.
