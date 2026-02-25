# sauce-demo-automation

## General Description

This project is a UI test automation framework built using:

- **TypeScript**
- **Playwright**
- **Cucumber (BDD)**

It follows best practices such as:

- **Page Object Model (POM)** for maintainability
- **Cucumber step definitions** for readable test scenarios
- **TestContext** to share state across steps
- **Environment configuration** via `.env` file

The framework is designed to validate core functionalities of the Sauce Demo application such as:

- Login
- Checkout

Playwright + Cucumber has been chosen as the main technologies since they provide a fast solution, reliable browser automation and business-readable specs that multiple roles can collaborate on.

- Stability + auto-waiting: Playwright waits for elements to be ready (visible, attached, actionable), which reduces flaky timing issues compared to many Selenium-style patterns.

- Modern browser coverage: Chromium, Firefox, WebKit (great if you care about Safari-like behavior).

- Great tooling: traces, screenshots, video, network interception, test artifacts—super useful for debugging CI failures.


---

## Initial Setup

### 1. Install Node.js

This project requires:

> **Node.js v22 or higher**

Verify installation:

```bash
node -v
```
### 2. Install Dependencies
```bash
npm install
```
### 3. Configure Environment Variables
Create a .env file in the root directory based on .env.template.
Example:
```
BASE_URL=https://www.saucedemo.com
USER=standard_user
PASS=secret_sauce
```

---

## Framework structure
```text
sauce-demo-automation/
│
├── features/ # Gherkin feature files
│ ├── login.feature # Defines 2 test scenarios for Login
│ └── checkout.feature # Defines 2 test scenarios for Checkout
│
├── src/
│ ├── config/ # Environment configuration
│ │ └── environment.config.ts
│ │
│ ├── pages/ # Page Object Models for every page used in the test scenarios
│ │ ├── login.page.ts
│ │ ├── products.page.ts
│ │ ├── cart.page.ts
│ │ └── checkout.page.ts
│ │
│ ├── steps/ # Step definitions that uses the shared test context
│ │ ├── login.steps.ts
│ │ ├── products.steps.ts
│ │ ├── cart.steps.ts
│ │ └── checkout.steps.ts
│ │
│ └── utils/
│ ├── hooks.ts # Before/After hooks (opens and closes browser)
│ └── test.context.ts # Shared test context
│
├── .env # Environment variables
├── .env.template # Example env file
├── cucumber.js # Cucumber configuration
├── playwright.config.ts # Playwright configuration
├── tsconfig.json # TypeScript configuration
└── package.json
```

---

## Running Tests
Execute all tests with:
```
npm run test
```
This command will:
1. Load feature files from features/
2. Execute step definitions from src/steps/
3. Launch Playwright browser
4. Run scenarios using Cucumber

---

## Test Report
After execution, reports are generated in:
```
reports/
```
The folder may include:
1. JSON report (.json)
2. HTML report (.html)

To view the report:
1. Navigate to the reports/ folder
2. Open the HTML file in a browser
