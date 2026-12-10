# Mini Khata — Implementation Plan

## 1. Project Overview

Mini Khata will be developed as a simple browser-based udhaar management application for small shopkeepers.

The application will use:

- HTML for page structure.
- CSS for styling and layout.
- JavaScript for application behaviour and business logic.
- Browser localStorage for saving data.

No external libraries, packages, frameworks, or build tools will be required.

## 2. Technical Architecture

The application will be divided into three main parts.

### A. User Interface — index.html

Responsibilities:

- Create the main application page.
- Display the customer list.
- Provide forms for adding customers.
- Provide forms for recording udhaar.
- Provide forms for receiving payments.
- Display customer balances.
- Load the ui.js and logic.js scripts.

### B. User Interaction — ui.js

Responsibilities:

- Handle form submissions and button clicks.
- Read information entered by the shopkeeper.
- Call the appropriate functions from logic.js.
- Display success and error messages.
- Refresh the customer information displayed on the page.
- Save application data to localStorage.
- Load previously saved data when the page opens.

### C. Business Logic — logic.js

Responsibilities:

- Create and manage the application's data.
- Add customers.
- Validate customer information.
- Record udhaar transactions.
- Record payment transactions.
- Calculate customer balances.
- Enforce all business rules R1–R6.
- Return clear success or error responses.
- Provide application data through getData().

The business logic must remain independent of the user interface and localStorage.

## 3. Data Structure

The application will maintain customer records and their transactions.

A proposed internal data structure:

```javascript
{
  customers: [
    {
      name: "Ahmed",
      phone: "0300-1",
      limit: 5000,
      transactions: [
        {
          type: "udhaar",
          amount: 1500,
          date: "2026-12-09"
        },
        {
          type: "payment",
          amount: 500,
          date: "2026-12-10"
        }
      ]
    }
  ]
}
```

This structure keeps each customer's transactions associated with that customer.

The balance will be calculated from the transactions rather than stored as a separate manually updated value.

**Balance = Total Udhaar − Total Payments**

The final structure must be compatible with createKhata(savedData) and getData().

## 4. Data Persistence Strategy

Browser localStorage will be used to preserve application data.

Implementation approach:

1. When the page opens, ui.js will check localStorage for previously saved data.
2. If saved data exists, ui.js will load and pass it to createKhata(savedData).
3. If no saved data exists, ui.js will initialize the application using createKhata().
4. After a successful customer or transaction action, ui.js will retrieve updated data using getData().
5. The updated data will be saved in localStorage.
6. When the page refreshes, the saved information will be loaded again.

Rejected actions must not overwrite valid saved data with changed or invalid information.

## 5. Implementation Phases

### Phase 1: Business Logic

File: logic.js

Tasks:

- Create the createKhata(savedData) function.
- Initialize the application data.
- Implement addCustomer().
- Implement addUdhaar().
- Implement addPayment().
- Implement getBalance().
- Implement getData().
- Apply all relevant business rules.
- Ensure rejected actions do not modify application data.

Expected result:

The business logic should work independently of the user interface and pass the provided tests T1–T8.

### Phase 2: User Interface

File: index.html

Tasks:

- Create the main application layout.
- Add a customer registration form.
- Add an udhaar entry form.
- Add a payment entry form.
- Add a customer list section.
- Add a balance display.
- Add areas for success and error messages.
- Apply basic responsive styling.

Expected result:

The shopkeeper should be able to interact with all required application features through the browser.

### Phase 3: User Interaction

File: ui.js

Tasks:

- Connect customer form submissions to addCustomer().
- Connect udhaar form submissions to addUdhaar().
- Connect payment form submissions to addPayment().
- Display updated customer information.
- Display success and error messages.
- Connect localStorage loading and saving.
- Refresh the displayed information after successful actions.

Expected result:

The user interface should communicate correctly with the business logic and preserve application data.

### Phase 4: Integration and Verification

Tasks:

- Connect all application files.
- Verify that normal script loading works.
- Run the existing tests.
- Test customer registration.
- Test udhaar and payment workflows.
- Test page refresh and data persistence.
- Verify that rejected actions do not change existing data.

Expected result:

All required features should work together and follow the client requirements.

## 6. Testing Strategy

The provided tests T1–T8 will be used to verify the business logic.

The tests will not be modified.

Testing will cover:

- Correct balance calculations.
- Payment calculations.
- Duplicate phone number rejection.
- Positive amount validation.
- Udhaar limit enforcement.
- Payment limit enforcement.
- Separate customer balances.
- No changes after rejected transactions.

Additional manual browser testing will verify the user interface and localStorage persistence.

## 7. File Responsibilities

| File | Responsibility |
|---|---|
| AGENTS.md | Instructions and rules for the AI agent |
| client-brief.md | Original client requirements |
| spec.md | Detailed application specification |
| plan.md | Technical implementation plan |
| tasks.md | Individual implementation tasks |
| index.html | Application page and user interface |
| ui.js | User interactions and localStorage |
| logic.js | Business rules and calculations |
| test-tool.js | Test helper functions |
| tests.html | Browser-based test page |
| tests.js | Provided application tests |

## 8. Development Rules

- Follow AGENTS.md and the approved specification.
- Complete one task at a time.
- Do not modify unrelated working code.
- Do not install additional dependencies.
- Keep business logic separate from UI and storage handling.
- Do not modify protected test files.
- Run relevant tests after implementation tasks.
- Stop after each task and wait for approval.
- Ask for clarification if a requirement is unclear.

## 9. Out of Scope

The following features will not be developed:

- Login or authentication.
- Online payment processing.
- SMS notifications.
- CRM functionality.
- Additional features not requested by the client.

## 10. Completion Criteria

The project will be considered complete when:

- All required customer and transaction operations work.
- All business rules are enforced.
- Customer balances are calculated correctly.
- Rejected actions leave existing data unchanged.
- Data persists after refreshing the page.
- The existing tests T1–T8 pass.
- The application works without installing packages or running a build step.