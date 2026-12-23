# MoneyTrack — Income & Expense Tracker

A responsive browser-based income and expense tracker built with **HTML5, CSS3 and vanilla JavaScript**. No frameworks or build tools are required.

## Features

### Core requirements
- Add transactions with description, amount, type, category and date.
- Summary cards for total income, total expenses and current balance.
- Income and expenses are visually distinguished.
- Delete transactions; summaries update automatically.
- Form validation for required fields and positive amounts.
- Friendly empty state when there are no matching transactions.
- Responsive layout for mobile, tablet and desktop.
- Transactions persist using browser `localStorage`.

### Bonus features
- Dark/light mode toggle (preference is saved).
- Search transactions by description or category.
- Filter by all, income or expenses.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Add a transaction using the form.

No installation or server is needed. You can also use the VS Code Live Server extension.

## Project structure

```text
income-expense-tracker/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Technology used
- HTML5 semantic elements and labelled form controls
- CSS3, Grid, Flexbox and media queries
- JavaScript ES6+, DOM manipulation, array methods and `localStorage`

## Data and privacy
Transactions are stored locally in the browser using `localStorage`. They are not uploaded to a server. Clearing the browser's site data may remove them.

## GitHub setup

```bash
git init
git add .
git commit -m "Build responsive income and expense tracker"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/income-expense-tracker.git
git push -u origin main
```

## Deploy with GitHub Pages

1. Push the project to a GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then save.
5. Wait for GitHub Pages to publish the site. Your live URL will appear in the Pages settings.

## AI assistance note

AI assistance was used to help draft the initial HTML structure, CSS styling, JavaScript logic and README documentation. Review and understand the code, test it, and make any changes you need before submission. Be prepared to explain the implementation during your viva.
