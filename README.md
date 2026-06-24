# Quality Assurance Test Plan & Automation Strategy

| | |
|---|---|
| **Target Application** | Tricentis Demo Web Shop |
| **Automation Toolchain** | Playwright ( JavaScript) |
| **Document Version** | 1.1 |
| **Status** | Draft — Pending Review |
| **Owner** | QA Engineering |
| **Last Revised** | June 2026 |

> **Document Scope:** This Test Plan defines the automation strategy, test scope, acceptance criteria, and execution governance for the Tricentis Demo Web Shop regression suite. It is intended as a working reference for QA engineers, development leads, and non-technical business stakeholders.

---

## Table of Contents

1. [Introduction & Strategy Objectives](#1-introduction--strategy-objectives)
2. [Scope](#2-scope)
3. [Entry & Exit Criteria](#3-entry--exit-criteria)
4. [Test Plan Architecture & System Flow](#4-test-plan-architecture--system-flow)
5. [Test Cases Specification](#5-test-cases-specification)
6. [Test Execution & Reporting Strategy](#6-test-execution--reporting-strategy) — [How to Run](#61-how-to-run)
7. [Defect Management](#7-defect-management)
8. [Risks & Mitigations](#8-risks--mitigations)

---

## 1. Introduction & Strategy Objectives

### 1.1 Purpose

This document establishes the end-to-end automation strategy for validating core user journeys on the Tricentis Demo Web Shop. The suite targets high-priority regression paths — authentication, search, cart management, and checkout — using Playwright's native browser automation engine.

The primary objectives are to:

- Detect functional regressions before they reach production.
- Reduce manual regression effort by automating stable, high-frequency flows.
- Provide stakeholders with transparent, artifact-backed quality gates on every release.

### 1.2 Automation Tool Rationale: Playwright

Playwright was selected over alternatives (Selenium, Cypress) based on the following capabilities directly relevant to this project:

| Capability | Benefit |
|---|---|
| **Auto-Wait Engine** | Eliminates flaky hardcoded delays; waits for elements to be visible, attached, and actionable before interacting. |
| **Isolated Browser Contexts** | Enables parallel test runs with zero session bleed. Auth states can be stored and reused, eliminating redundant login flows across test suites. |
| **Multi-Browser Support** | Single test suite executes across Chromium, Firefox, and WebKit without code duplication. |
| **Built-in Trace Viewer** | Generates post-failure artifacts: video replay, DOM snapshots, and network timeline — reducing mean time to root cause. |


---

## 2. Scope

### 2.1 In Scope

The following functional modules are covered by this automation suite:

- User authentication (valid login, invalid login)
- Product search (exact match, partial/wildcard match, advanced filtered search)
- Shopping cart operations (item addition, cart state persistence)
- End-to-end checkout pipeline (authenticated user, COD payment)

### 2.2 Out of Scope

The following areas are explicitly excluded from this release of the test plan:

- Guest checkout flow
- Account registration and profile management
- Payment gateway integrations beyond Cash on Delivery
- Performance, load, and stress testing
- Mobile native application testing

---

## 3. Entry & Exit Criteria

### 3.1 Entry Criteria

The following conditions must be satisfied before test execution begins:

- The application under test is deployed and accessible at the target URL.
- All test accounts and seed data are provisioned in the test environment.
- Playwright dependencies and browser binaries are installed and verified (`npx playwright install`).
- The `playwright.config.ts` file is configured for the target environment.
- All test cases have been peer-reviewed and approved.

### 3.2 Exit Criteria

Test execution is considered complete when:

- 100% of planned test cases have been executed.
- All Critical Severity and High Severity defects are resolved and re-retested.
- Test pass rate meets or exceeds **95%** across all browsers.
- HTML report, traces, and video artifacts are archived and accessible to stakeholders.

---

## 4. Test Plan Architecture & System Flow

The following diagram represents the high-level user journey covered by this suite, from entry point through to order confirmation:

```
[User Entry]
     │
     ▼
[Authentication]   ──────────────────────────────────────────────┐
     │                                                           │
     ▼                                                           │
[Product Search]                                                 │
     │                                                           │
     ▼                                                           │
[Add to Cart]                                                    │
     │                                                           │
     ▼                                                           │
[Cart Review & Validation]                                       │
     │                                                           │
     ▼                                                           │
[Checkout Pipeline]  ──>  [Order Confirmation]   ◄───────────────┘
```

Each node in this flow corresponds to a dedicated test Scenario. Failures at any stage block progression to dependent downstream steps.

---

## 5. Test Cases Specification

### Test Case Summary

| Test ID | Module | Title | Priority | 
|---|---|---|---|
| TC-LOGIN-001 | Authentication | Successful login with valid credentials | Critical | 
| TC-LOGIN-002 | Authentication | Login rejection with invalid credentials | Critical | 
| TC-SEARCH-001 | Search | Exact product name match | High |
| TC-SEARCH-002 | Search | Partial keyword / wildcard search | High | 
| TC-SEARCH-003 | Search | Advanced filtered search by category | High | 
| TC-CART-001 | Cart | Add item and verify cart badge update | Critical | 
| TC-CART-002 | Cart | Cart state persistence across navigation | Critical | 
| TC-CHCK-001 | Checkout | End-to-end checkout as authenticated user | Critical | 

---

###  Scenario 1: Authentication & Session Management

**Objective:** Verify that the authentication system correctly grants access to valid users and blocks invalid login attempts. 

---

#### TC-LOGIN-001 — Successful Login with Valid Credentials

| Field | Detail |
|---|---|
| **Test ID** | TC-LOGIN-001 |
| **Priority** |  Critical |
| **Type** | Functional / Positive |
| **Automated** | Yes |

**Preconditions:**
- A valid, active user account is registered in the test environment.
- The browser context is clean (no prior session cookies).

**Test Steps:**

| Step | Action | Expected Outcome |
|---|---|---|
| 1 | Navigate to `https://demowebshop.tricentis.com` | Homepage loads without errors |
| 2 | Click the "Log in" link in the top navigation bar | Login page renders at `/login` |
| 3 | Enter a valid registered email address in the Email field | Field accepts input |
| 4 | Enter the correct corresponding password in the Password field | Field accepts input (masked) |
| 5 | Click the "Log in" button | Form submits |

**Expected Result:**
- User is redirected to the homepage (`/`).
- The top navigation displays the authenticated user's email address as a link.
- The "Log in" link is replaced by a "Log out" link.
- No error banners are present.

**Pass/Fail Criteria:** PASS if all assertions resolve within the configured timeout. FAIL if any redirect, element state, or text assertion fails.


---

#### TC-LOGIN-002 — Login Rejection with Invalid Credentials

| Field | Detail |
|---|---|
| **Test ID** | TC-LOGIN-002 |
| **Priority** |  Critical |
| **Type** | Functional / Negative |
| **Automated** | Yes |

**Preconditions:**
- The browser context is on the login page (`/login`).
- The email address entered belongs to a registered account; the password is intentionally incorrect.

**Test Steps:**

| Step | Action | Expected Outcome |
|---|---|---|
| 1 | Enter a valid registered email address | Field accepts input |
| 2 | Enter an incorrect password string | Field accepts input (masked) |
| 3 | Click the "Log in" button | Form submits |

**Expected Result:**
- The user remains on the `/login` page; no redirect occurs.
- A validation error summary block is visible and contains the message: *"Login was unsuccessful. Please correct the errors and try again.
No customer account found"*

**Pass/Fail Criteria:** PASS if error banner is visible and URL remains `/login`. FAIL if the user is redirected or no error is shown.


---

### Scenario 2: Search Engine Functionality

**Objective:** Validate that the product search engine returns accurate, relevant results across three distinct query modes — exact match, partial match, and advanced filtered search. Results must reflect catalogue state correctly.

---

#### TC-SEARCH-001 — Exact Product Name Match

| Field | Detail |
|---|---|
| **Test ID** | TC-SEARCH-001 |
| **Priority** |  High |
| **Type** | Functional / Positive |
| **Automated** | Yes |

**Preconditions:**
- User is on any page of the storefront with access to the global search bar.
- The product "Build your own cheap computer" exists in the catalogue.

**Test Steps:**

| Step | Action | Expected Outcome |
|---|---|---|
| 1 | Click the search input in the top navigation | Input receives focus |
| 2 | Type `"Build your own cheap computer"` | Text appears in the input field |
| 3 | Press Enter or click the Search button | Search executes and results page loads |

**Expected Result:**
- The search results page loads at `/search`.
- At least one product card is returned.
- The returned product title contains the text "Build your own cheap computer".
- No "No products found" message is displayed.

**Pass/Fail Criteria:** PASS if the target product is present in results. FAIL if zero results are returned or the product is absent.

---

#### TC-SEARCH-002 — Partial Keyword / Wildcard Search

| Field | Detail |
|---|---|
| **Test ID** | TC-SEARCH-002 |
| **Priority** |  High |
| **Type** | Functional / Positive |
| **Automated** | Yes |

**Preconditions:**
- User is on the storefront homepage.
- Multiple products containing the keyword "Laptop" exist in the catalogue.

**Test Steps:**

| Step | Action | Expected Outcome |
|---|---|---|
| 1 | Enter the keyword `"diamon"` in the top search bar | Text appears in the input field |
| 2 | Click the Search button or press Enter | Results page loads |

**Expected Result:**
- The results grid displays one or more product cards.
- Every returned product title contains the substring "diamon" (case-insensitive).
- No unrelated products appear in the result set.

**Pass/Fail Criteria:** PASS if all visible product titles contain "diamon". FAIL if the result set is empty or contains unrelated products.

---

#### TC-SEARCH-003 — Advanced Filtered Search by Category

| Field | Detail |
|---|---|
| **Test ID** | TC-SEARCH-003 |
| **Priority** |  High |
| **Type** | Functional / Positive |
| **Automated** | Yes |

**Preconditions:**
- User is on the `/search` page.
- Book products are present in the catalogue under the "Books" category.

**Test Steps:**

| Step | Action | Expected Outcome |
|---|---|---|
| 1 | Enter `"phone"` in the search query input | Text is entered |
| 2 | Check the "Advanced search" checkbox | Advanced filters panel expands |
| 3 | Select "Electronics" from the Category dropdown | Category is selected |
| 4 | Check "Automatically search sub categories" | Checkbox is checked |
| 5 | Click the Search button | Results page loads with filters applied |

**Expected Result:**
- Only products belonging to the "Electronics" category are returned.
- All result titles are relevant to the "phone" keyword.
- Sub-category items are included in the result set where applicable.

**Pass/Fail Criteria:** PASS if results are scoped to the Books category. FAIL if products from unrelated categories appear in results.

---

### Scenario 3: Shopping Cart Management

**Objective:** Confirm that the cart engine correctly reflects product additions in real time, persists state throughout the session, and presents accurate pricing and quantity data on the cart review page.

---

#### TC-CART-001 — Add Item and Verify Cart Badge Update

| Field | Detail |
|---|---|
| **Test ID** | TC-CART-001 |
| **Priority** | P1 — Critical |
| **Type** | Functional / Positive |
| **Automated** | Yes |

**Preconditions:**
- User is browsing a Book through search functionality.
- Cart is currently empty (count badge shows `(0)`).

**Test Steps:**

| Step | Action | Expected Outcome |
|---|---|---|
| 1 | Search for the product card for "Computing and Internet" | Product card is visible |
| 2 | Click the "Add to cart" button on that product card | Request is submitted |

**Expected Result:**
- A green success notification bar appears at the top of the page: *"The product has been added to your shopping cart."*
- The cart quantity badge in the top navigation updates from `(0)` to `(1)`.
- No error messages or page redirects occur.

**Pass/Fail Criteria:** PASS if the notification is visible and the badge count equals `(1)`. FAIL if the notification does not appear or the badge does not update.

---

#### TC-CART-002 — Cart State Persistence Across Navigation

| Field | Detail |
|---|---|
| **Test ID** | TC-CART-002 |
| **Priority** |  Critical |
| **Type** | Functional / State Validation |
| **Automated** | Yes |

**Preconditions:**
- TC-CART-001 has executed successfully; the cart contains one item ("Computing and Internet").

**Test Steps:**

| Step | Action | Expected Outcome |
|---|---|---|
| 1 | Navigate to the Cart page | Cart page loads |
| 2 | Inspect each column of the cart item row | Values are correct and consistent |

**Expected Result:**
The cart page displays a row for "Computing and Internet" with all of the following correct:
- **Product name** matches the added item.
- **Unit price** reflects the correct catalogue price.
- **Quantity** shows `1`.
- **Row subtotal** equals unit price × quantity.
- The order summary total is consistent with the item subtotal.

**Pass/Fail Criteria:** PASS if all five data points are accurate. FAIL if any value is missing, mismatched, or zero.

---

### Scenario 4: Checkout Pipeline

**Objective:** Validate the complete multi-step checkout funnel from cart review through to order confirmation. Each accordion step must transition correctly, persist user input, and culminate in a unique order reference number on the confirmation page.

---

#### TC-CHCK-001 — End-to-End Checkout as Authenticated User

| Field | Detail |
|---|---|
| **Test ID** | TC-CHCK-001 |
| **Priority** |  Critical |
| **Type** | End-to-End / Integration |
| **Automated** | Yes |
| **Depends On** | TC-LOGIN-001, TC-CART-001 |

**Preconditions:**
- User is authenticated with a valid session.
- Cart contains at least one purchasable item.
- A saved billing and shipping address exists on the user's account.

**Test Steps:**

| Step | Stage | Action | Expected Outcome |
|---|---|---|---|
| 1 | Cart Review | Navigate to `/cart`, check the Terms of Service checkbox, click "Checkout" | Redirected to checkout flow |
| 2 | Billing Address | Select the saved address option, click "Continue" | Billing step collapses; Shipping step activates |
| 3 | Shipping Address | Select the saved address option, click "Continue" | Shipping address step collapses; Shipping Method activates |
| 4 | Shipping Method | Select "Ground" (standard shipping), click "Continue" | Shipping method step collapses; Payment Method activates |
| 5 | Payment Method | Select "Cash On Delivery (COD)", click "Continue" | Payment method step collapses; Payment Info activates |
| 6 | Payment Information | Review the displayed COD summary, click "Continue" | Payment info step collapses; Order Confirm activates |
| 7 | Confirm Order | Review the itemised order summary, click "Confirm" | Page redirects to `/checkout/completed` |

**Expected Result:**
- The page lands on `/checkout/completed`.
- The heading reads: *"Your order has been successfully processed!"*
- A unique, non-empty order number is displayed on screen.
- No error messages appear at any step of the funnel.

**Pass/Fail Criteria:** PASS if the confirmation page is reached and a valid order number is present. FAIL if any step fails to transition, an error is thrown, or the order number is absent.

---

## 6. Test Execution & Reporting Strategy

### 6.1 How to Run

**Prerequisites:** Node.js `v18.20.4`

#### Step 1 — Install Node.js v18.20.4

**Option A: Using nvm (recommended)**

```bash
# Install nvm (if not already installed)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Restart your terminal, then install and use the required version
nvm install 18.20.4
nvm use 18.20.4

# Verify
node --version   # should print v18.20.4
```

**Option B: Direct download**

Download the Node.js `v18.20.4` installer for your OS from the [official Node.js releases page](https://nodejs.org/en/download/releases) and follow the installer instructions.

#### Step 2 — Install dependencies and run

```bash
# Install dependencies
npm install

# Install Playwright browser binaries
npx playwright install

# Run the full test suite (all spec files, Chromium)
npx playwright test

# Run a specific test suite
npx playwright test tests/01-TS-LOGIN.spec.js
npx playwright test tests/02-TS-SEARCH.spec.js
npx playwright test tests/03-TS-CART.spec.js
npx playwright test tests/04-TS-CHCK.spec.js

# Run in headed mode (browser visible)
npx playwright test --headed

# Open the HTML report after a run
npx playwright show-report
```

### 6.2 Playwright Configuration

The core settings governing artifact capture on failure while testing on three different browsers in parallel:


### 6.3 Native HTML Report

After every run, Playwright generates a self-contained HTML report (`playwright-report/index.html`) which includes:

- **Pass/fail status** per test and per browser project.
- **Failure diagnostics** showing the exact assertion that failed, the received value, and the expected value.
- **Embedded Trace Viewer** allowing stakeholders to step through each action, inspect the DOM state at any point, review console logs, and examine network requests — all without requiring local environment setup.


### 6.4 Metrics & Quality Gates

The following metrics are tracked per execution cycle:

| Metric | Target |
|---|---|
| Overall pass rate | ≥ 95% |
| P1 test pass rate | 100% |
| Execution time (full suite) | ≤ 10 minutes |
| Flaky test rate | ≤ 2% |

Any run that breaches a P1 target threshold must be investigated and resolved before the next test cycle proceeds.

---

## 7. Defect Management

### 7.1 Defect Severity & Priority Matrix

| Severity | Definition | Example |
|---|---|---|
| **P1 — Critical** | System unusable; core flow broken | Checkout fails; user cannot log in |
| **P2 — High** | Major feature impaired; workaround unlikely | Search returns no results for valid queries |
| **P3 — Medium** | Feature impaired but workaround exists | Validation message missing but submission still blocked server-side |
| **P4 — Low** | Cosmetic or minor UX issue | Label text truncated on mobile |

### 7.2 Defect Lifecycle

```
New  ──>  Assigned  ──>  In Progress  ──>  Fixed  ──>  Re-Test  ──>  Closed
                                               │
                                               ▼
                                          Reopened (if re-test fails)
```

---

## 8. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Target application downtime or environment instability | Medium | High | Add a pre-test health check confirming the homepage returns 200 before the suite begins |
| Test account or seed data missing | Medium | Critical | Provision dedicated test credentials and verify them as part of the entry criteria checklist |
| Flaky tests caused by slow element rendering | Low | Medium | Rely on Playwright's auto-wait engine; set a generous global timeout in `playwright.config.ts` |
| Cross-browser inconsistencies in UI behaviour | Low | Medium | Run the suite against all three browser projects (Chromium, Firefox, WebKit) and triage failures per browser |
| Checkout flow changes breaking the E2E test | Medium | High | Scope selectors to stable attributes (e.g., `data-testid`) rather than text or positional locators |

---
