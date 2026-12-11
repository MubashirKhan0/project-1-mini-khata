# Mini Khata — Development Tasks

## Project: Mini Khata

**Development Approach:** Spec-Driven Development (SDD)

**Technology:** HTML, CSS, JavaScript, localStorage

**Important:** Complete one task at a time. After completing each task, stop and wait for approval before starting the next task.

---

## Phase 1: Business Logic (logic.js)

### Task 1 — Initialize Khata

**Objective:** Create the main business logic structure.

Work:
- Create the `createKhata(savedData)` function.
- Initialize the application data.
- Support optional previously saved data.
- Return an object containing the required application functions.

Acceptance Criteria:
- `createKhata()` works without saved data.
- `createKhata(savedData)` initializes from supplied data.
- Required functions are available through the returned object.

### Task 2 — Add Customer

**Objective:** Implement customer registration.

Work:
- Implement `addCustomer({ name, phone, limit })`.
- Validate required customer information.
- Validate positive whole-number udhaar limit.
- Prevent duplicate phone numbers.

Acceptance Criteria:
- Valid customers are accepted.
- Missing or invalid information is rejected.
- Duplicate phone numbers are rejected.
- Rejected customer creation does not change existing data.

### Task 3 — Add Udhaar

**Objective:** Implement customer udhaar transactions.

Work:
- Implement `addUdhaar(phone, amount, date)`.
- Validate the transaction amount.
- Check the customer's current balance.
- Enforce the customer's udhaar limit.

Acceptance Criteria:
- Valid udhaar is accepted.
- Zero, negative, or invalid amounts are rejected.
- Udhaar exactly reaching the limit is accepted.
- Udhaar exceeding the limit is rejected.
- Rejected transactions do not change existing data.

### Task 4 — Receive Payment

**Objective:** Implement payment transactions.

Work:
- Implement `addPayment(phone, amount, date)`.
- Validate the payment amount.
- Check the customer's current balance.
- Prevent payments greater than the current balance.

Acceptance Criteria:
- Valid payments are accepted.
- Zero, negative, or invalid amounts are rejected.
- Payments greater than the current balance are rejected.
- Rejected payments do not change existing data.

### Task 5 — Calculate Customer Balance

**Objective:** Calculate each customer's outstanding balance.

Work:
- Implement `getBalance(phone)`.
- Calculate total udhaar minus total payments.
- Keep each customer's balance separate.

Acceptance Criteria:
- Balance calculations are correct.
- Payments reduce the balance.
- Different customers have separate balances.

### Task 6 — Return Application Data

**Objective:** Provide application data for saving.

Work:
- Implement `getData()`.
- Return the customer and transaction data required for persistence.

Acceptance Criteria:
- The returned data contains the current application records.
- The data can be used to initialize the application again.

### Task 7 — Verify Business Logic

**Objective:** Verify the business rules using the provided tests.

Work:
- Run the existing T1–T8 tests.
- Identify and fix problems in the application code.
- Do not modify the protected test files.

Acceptance Criteria:
- All eight provided tests pass.
- Existing test files remain unchanged.

---

## Phase 2: User Interface (index.html)

### Task 8 — Create Main Page Structure

**Objective:** Build the basic application page.

Work:
- Create the main HTML structure.
- Add the application heading.
- Create sections for customers, udhaar, and payments.
- Include the required JavaScript files using normal script tags.

Acceptance Criteria:
- The page opens correctly in the browser.
- The required sections are visible.
- Scripts load without errors.

### Task 9 — Create Customer Form

**Objective:** Allow the shopkeeper to enter customer information.

Work:
- Add name input.
- Add phone input.
- Add udhaar limit input.
- Add customer submission button.

Acceptance Criteria:
- All required fields are available.
- The form can be submitted.

### Task 10 — Create Udhaar and Payment Forms

**Objective:** Allow the shopkeeper to record transactions.

Work:
- Add customer selection or phone input for udhaar.
- Add amount and date fields.
- Add customer selection or phone input for payment.
- Add amount and date fields.

Acceptance Criteria:
- Both transaction forms are available.
- Required information can be entered.

### Task 11 — Create Customer Balance Display

**Objective:** Display customer records and outstanding balances.

Work:
- Create a customer list section.
- Provide space for customer name and phone.
- Display each customer's current balance.
- Provide areas for success and error messages.

Acceptance Criteria:
- The page has a clear customer balance display.
- Each customer can be represented separately.

---

## Phase 3: User Interaction (ui.js)

### Task 12 — Connect Customer Form

**Objective:** Connect the customer form to business logic.

Work:
- Handle customer form submission.
- Read the entered information.
- Call `addCustomer()`.
- Display the result.

Acceptance Criteria:
- Valid customer submissions work.
- Rejected submissions display clear error messages.

### Task 13 — Connect Udhaar Form

**Objective:** Connect the udhaar form to business logic.

Work:
- Read the selected customer, amount, and date.
- Call `addUdhaar()`.
- Display the result.

Acceptance Criteria:
- Valid udhaar transactions are recorded.
- Rejected transactions display clear error messages.

### Task 14 — Connect Payment Form

**Objective:** Connect the payment form to business logic.

Work:
- Read the selected customer, amount, and date.
- Call `addPayment()`.
- Display the result.

Acceptance Criteria:
- Valid payments are recorded.
- Rejected payments display clear error messages.

### Task 15 — Update Customer Display

**Objective:** Keep the user interface updated.

Work:
- Read current customer information from the application.
- Display all customers.
- Display updated balances after successful actions.
- Refresh the display when necessary.

Acceptance Criteria:
- New customers appear in the list.
- Udhaar updates the correct customer's balance.
- Payments update the correct customer's balance.
- Rejected actions do not produce incorrect balance updates.

### Task 16 — Implement localStorage

**Objective:** Preserve application data after page refresh.

Work:
- Load saved data when the page opens.
- Initialize `createKhata(savedData)` with saved data when available.
- Save updated data using `getData()`.
- Save after successful actions.
- Do not overwrite valid saved data after rejected actions.

Acceptance Criteria:
- Customer data remains after refresh.
- Transaction history remains after refresh.
- Customer balances remain correct after refresh.

---

## Phase 4: Integration and Final Verification

### Task 17 — Integrate Application Files

**Objective:** Verify that all application parts work together.

Work:
- Verify the connection between index.html, ui.js, and logic.js.
- Check script loading order.
- Check browser console for errors.

Acceptance Criteria:
- All application files load correctly.
- UI interactions call the correct business logic functions.
- No unnecessary dependencies are introduced.

### Task 18 — Final Testing

**Objective:** Verify the complete application.

Work:
- Run the provided T1–T8 tests.
- Manually test customer registration.
- Manually test udhaar and payment.
- Test rejected actions.
- Test multiple customers.
- Refresh the browser and verify saved data.

Acceptance Criteria:
- All provided tests pass.
- All required features work.
- Business rules are enforced.
- Data persists after refresh.
- Rejected actions do not change existing data.

---

## Phase 5: Customer Search (FR-06)

### Task 19 — Add Customer Search Bar

**Objective:** Provide a search bar above the customer list.

Work:
- Add a search input above the customer list section.
- Add a place to display the "No customer found" message.
- Allow the search field to be cleared by the user.

Acceptance Criteria:
- The search bar is visible above the customer list.
- The search field can be typed in and cleared.
- Existing page behaviour is unchanged.

### Task 20 — Implement Customer Search Filtering

**Objective:** Filter the customer list as the shopkeeper types.

Work:
- Add a read-only searchCustomers(query) function to logic.js.
- Listen for input changes in the search field.
- Filter customers by name or phone number from the existing data.
- Support partial matching and case-insensitive name matching.
- Display "No customer found" when nothing matches.
- Display all customers again when the search field is cleared.

Acceptance Criteria:
- Full-name, partial-name, and phone searches show matching customers.
- Name search is case-insensitive.
- Unmatched searches show "No customer found".
- Clearing the search shows all customers.
- Searching does not change customer records, balances, or localStorage data.

### Task 21 — Verify Customer Search

**Objective:** Confirm search works and never changes data.

Work:
- Run the provided T1–T8 tests.
- Add T9 (R8) at the bottom of tests.js.
- Test full-name, partial-name, phone-number, and case-insensitive search.
- Test the no-match message and clearing the field.
- Verify that balances and saved data are unchanged after searching.

Acceptance Criteria:
- All provided tests still pass.
- T9 passes.
- All search acceptance criteria are met.
- No data is modified by searching.

---

## Development Rules

1. Complete only one task at a time.
2. Do not start the next task without approval.
3. Follow AGENTS.md, spec.md, and plan.md.
4. Do not add unrequested features.
5. Do not install packages or dependencies.
6. Do not modify test-tool.js or tests.html.
7. Do not modify the provided T1–T8 tests in tests.js.
8. Make small and focused code changes.
9. Run relevant tests after implementation tasks.
10. Explain the completed task and wait for approval.
11. Implement customer search exactly according to the approved requirements. Search must work by name or phone number and must not modify customer data, transactions, balances, or saved data.

## Project Completion

The project is complete when all 21 tasks are completed, all required business rules work correctly, the provided tests pass, customer search works without changing any data, and application data persists after refreshing the browser.