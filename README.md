# ParaBank AI QA Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-1.59-45ba4b)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6)
![DeepSeek](https://img.shields.io/badge/AI-DeepSeek-111827)
![Status](https://img.shields.io/badge/status-portfolio_ready-2563eb)

QA automation framework for the public [ParaBank demo application](https://parabank.parasoft.com/parabank/). It combines Playwright, TypeScript, Page Object Model design, authenticated test setup, CI-ready reporting, and optional DeepSeek AI workflows for test planning, test data generation, and failure analysis.

This project demonstrates how I structure an automation framework beyond isolated scripts: reusable page objects, shared fixtures, environment-driven configuration, reliable auth state handling, generated test artifacts, and AI-assisted QA utilities that support debugging and test design.

## What This Project Shows

- End-to-end UI automation for core banking workflows
- Page Object Model architecture with clean fixture injection
- Authenticated test setup using reusable Playwright storage state
- Positive, negative, boundary, and validation test coverage
- CI workflow with type checking, Playwright execution, and artifact upload
- Optional DeepSeek integration for AI-generated test cases, data, and failure reports
- Trace, screenshot, video, HTML report, and Markdown AI report support

## Automated Coverage

| Area              | Spec                                        | Coverage                                                                         |
| ----------------- | ------------------------------------------- | -------------------------------------------------------------------------------- |
| Authentication    | `tests/auth/register.spec.ts`               | New customer registration                                                        |
| Authentication    | `tests/auth/login.spec.ts`                  | Valid login, empty credentials, invalid credentials                              |
| Accounts          | `tests/accounts/open-account.spec.ts`       | Open savings account and verify account details                                  |
| Accounts          | `tests/accounts/account-activity.spec.ts`   | Account detail navigation, filters, transaction table, direct URL access         |
| Transactions      | `tests/transactions/bill-pay.spec.ts`       | Bill payment success path, required fields, amount validation, account mismatch  |
| Transactions      | `tests/transactions/transfer-funds.spec.ts` | Transfer success path, account dropdowns, result verification, amount validation |
| Loans             | `tests/loans/request-loan.spec.ts`          | Loan approval, new account link, denial scenario, form validation                |

Implemented UI suite: 32 Playwright specs plus an authenticated setup project.

## Tech Stack

- Playwright Test
- TypeScript
- Node.js
- Page Object Model
- Playwright fixtures
- GitHub Actions
- OpenAI-compatible SDK for DeepSeek
- Zod for AI response validation

## Architecture

```mermaid
flowchart LR
  Tests["Playwright specs"] --> Fixtures["Custom fixtures"]
  Fixtures --> Pages["Page objects"]
  Setup["Auth setup"] --> AuthState["Storage state"]
  Scripts["AI CLI scripts"] --> AI["DeepSeek layer"]
  AI --> Schemas["Zod schemas"]
  AI --> Reports["AI failure reports"]
  Pages --> ParaBank["ParaBank UI"]
```

## Project Structure

```text
.
|-- .github/workflows/         # CI workflow
|-- scripts/                   # AI CLI entry points
|-- src/
|   |-- ai/                    # DeepSeek client, prompts, schemas, generators
|   |-- fixtures/              # Shared Playwright fixtures
|   |-- helpers/               # Test data and random data helpers
|   `-- pages/                 # Page Object Model classes
|-- tests/
|   |-- accounts/
|   |-- auth/
|   |-- fixtures/
|   |-- loans/
|   `-- transactions/
|-- playwright.config.ts
`-- package.json
```

## Getting Started

Install dependencies and browser binaries:

```bash
npm install
npx playwright install chromium
```

Create your local environment file:

```bash
cp .env.example .env
```

PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure the required ParaBank values in `.env`:

```env
BASE_URL=https://parabank.parasoft.com/parabank/

TEST_USERNAME=your-parabank-user
TEST_PASSWORD=your-parabank-password
```

You can create a ParaBank user manually in the demo app, or run the registration test and copy the generated user into `.env` for authenticated test runs.

## Running Tests

Type check:

```bash
npx tsc --noEmit
```

Run the full suite:

```bash
npm test
```

Run with browser visible:

```bash
npm run test:headed
```

Open Playwright UI mode:

```bash
npm run test:ui
```

View the HTML report:

```bash
npm run test:report
```

Run a specific project:

```bash
npx playwright test --project=auth
npx playwright test --project=accounts
npx playwright test --project=transactions
npx playwright test --project=loans
```

Run a specific spec:

```bash
npx playwright test tests/transactions/bill-pay.spec.ts --project=transactions
```

## AI-Assisted QA

DeepSeek is optional. The Playwright suite runs without an AI key. To enable AI commands, add these values to `.env`:

```env
DEEPSEEK_API_KEY=your-deepseek-api-key
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-v4-flash
```

Generate test case ideas:

```bash
npm run ai:test-plan -- "Bill Pay feature"
npm run ai:test-plan -- "Login feature"
```

Generate banking test data:

```bash
npm run ai:test-data -- --type=payee --count=5
npm run ai:test-data -- --type=registration --count=3
npm run ai:test-data -- --type=boundary --count=10
```

Supported data types:

```text
registration, payee, transfer, loan, address, credentials, boundary
```

Analyze failed Playwright runs:

```bash
npm run ai:analyze
```

The analyzer scans `test-results/` and writes Markdown summaries to `reports/ai-failure-reports/`, including likely cause, failure type, suggested fix, confidence, and related areas to inspect.

## Reports and Artifacts

Generated locally and in CI:

- `playwright-report/`: Playwright HTML report
- `test-results/`: traces, screenshots, videos, and error context
- `reports/ai-failure-reports/`: DeepSeek-generated failure summaries
- `playwright/.auth/user.json`: reusable authenticated browser state

These outputs are ignored by git so the public repository stays clean and does not expose local sessions or secrets.

## CI Workflow

The GitHub Actions workflow runs on pushes and pull requests to `main` or `master`:

1. Install dependencies with `npm ci`
2. Install Chromium with Playwright dependencies
3. Run TypeScript validation
4. Run the Playwright suite
5. Upload Playwright reports and failure artifacts
6. Optionally run DeepSeek failure analysis when `DEEPSEEK_API_KEY` is configured as a repository secret

## Notes

- ParaBank is a public demo banking site, so test data and application behavior can occasionally vary.
- Tests run with one worker to keep authenticated account state predictable.
- Chromium is the active browser target for this portfolio version.
- This framework intentionally focuses on UI automation because the public ParaBank service endpoints can be unreliable.
- `.env`, auth state, reports, and raw Playwright artifacts are excluded from source control.

## License

ISC
