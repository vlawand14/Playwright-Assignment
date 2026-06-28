<<<<<<< HEAD
# TestMu AI Playwright Tests

This repository contains Playwright test scripts for the TestMu AI Selenium Playground scenarios (Simple Form Demo, Drag & Drop Sliders, Input Form Submit).

Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

Run tests

```bash
# Run all tests (headless)
npm test

# Run tests with headed browser
npm run test:headed

# Run tests in Chrome headed mode
npm run test:chrome
```

Ordered test files

- `tests/01-simple-form.spec.js`
- `tests/02-slider.spec.js`
- `tests/03-input-form.spec.js`

Notes

- Selectors in the tests are best-effort to be robust to small DOM differences; you may need to tweak selectors if the site layout changes.
- If you want me to run `npm install` and execute the tests here, say so and I'll try to run them and report results.
=======
# Playwright-Assignment
Playwright automation tests for TestMu AI Selenium Playground
>>>>>>> 0ee50a1bd457afb0521141fdd11e8fbdd0bf7604
