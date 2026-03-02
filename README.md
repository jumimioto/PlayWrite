# Playwright Automation Project

This project contains an end-to-end UI automation test suite using **Playwright** with **TypeScript**, configured for **CI** and **reporting**.

## Prerequisites

- Node.js (LTS) and npm installed

## Install dependencies

```bash
npm install
```

## Run tests locally

- **Run tests with HTML report:**

```bash
npm run test:report
```

After the run, open `playwright-report/index.html` in a browser.

- **Run tests with Allure results (requires Allure CLI to view):**

```bash
npm run test:allure
```

This generates `allure-results/`. To view the report, install Allure command line and run:

```bash
allure serve allure-results
```

## CI / CD (GitHub Actions)

When this repository is pushed to GitHub, the workflow in `.github/workflows/playwright-ci.yml` will:

- Install dependencies
- Install Playwright browsers
- Run the Playwright test suite
- Upload the HTML report as a workflow artifact

