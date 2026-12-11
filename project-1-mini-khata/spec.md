

# Mini Khata — Project Specification

## 1. Project Overview

**Project Name:** Mini Khata  
**Project Type:** Simple Web-Based Udhaar Management Application  
**Target User:** Small shopkeepers in Karachi, Pakistan.

Mini Khata is a simple application that helps shopkeepers manage customer records, udhaar (credit), received payments, and outstanding balances.

The main goal is to replace manual udhaar record-keeping with a simple digital system.

## 2. Project Goals

The application must allow a shopkeeper to:

1. Add new customers.
2. Record udhaar transactions.
3. Record received payments.
4. View every customer's current balance.
5. Keep customer and transaction data saved after refreshing the page.
6. Search for a customer by name or phone number.

## 3. Functional Requirements

### FR-01: Add Customer

The application must allow the shopkeeper to add a customer with:

- Customer name
- Phone number
- Udhaar limit

Requirements:

- All three fields are required.
- Phone numbers must be unique.
- Udhaar limit must be a positive whole number in rupees.
- A customer with a duplicate phone number must be rejected.

### FR-02: Add Udhaar

The application must allow the shopkeeper to record udhaar for an existing customer.

Required information:

- Customer phone number
- Udhaar amount

Optional information:

- Transaction date (stored with the transaction when provided; not required by the client brief)

Requirements:

- Amount must be a positive whole number.
- The new balance must not exceed the customer's udhaar limit.
- Udhaar exactly equal to the remaining available limit must be accepted.
- An invalid or over-limit transaction must be rejected.

### FR-03: Receive Payment

The application must allow the shopkeeper to record a payment received from a customer.

Required information:

- Customer phone number
- Payment amount

Optional information:

- Transaction date (stored with the transaction when provided; not required by the client brief)

Requirements:

- Payment amount must be a positive whole number.
- Payment cannot exceed the customer's current balance.
- A valid payment must reduce the customer's balance.

### FR-04: Display Customer Balance

The application must display all customers and their current outstanding balances.

The balance must be calculated separately for each customer.

**Balance Formula:**

Balance = Total Udhaar - Total Payments

### FR-05: Save Data

The application must preserve customer and transaction data after the page is refreshed.

Browser localStorage will be used for data persistence.

### FR-06: Search Customer

**Objective:** Allow the shopkeeper to quickly find a customer using their name or phone number.

#### Requirements

- Add a search bar to the customer list section.
- Allow searching by customer name.
- Allow searching by phone number.
- Show matching customer records based on the search query.
- Search should be case-insensitive for customer names.
- Allow partial name and phone number matching.
- Display a clear message if no matching customer is found.
- When the search field is cleared, display all customers again.
- Searching must not modify customer records, transactions, balances, or saved data.

#### Acceptance Criteria

- Searching with a customer's full name displays that customer.
- Searching with part of a customer's name displays matching customers.
- Searching with a phone number displays the matching customer.
- Searching with an unmatched query displays a "No customer found" message.
- Clearing the search field displays the complete customer list again.
- Search does not change customer balances or saved data.

## 4. Business Rules

These rules are mandatory and must be followed by the application.

| Rule | Description |
|---|---|
| R1 | Customer requires name, phone, and udhaar limit. The phone number must be unique. The limit must be a positive whole number. |
| R2 | Udhaar and payment amounts must be positive whole numbers. |
| R3 | Balance equals total udhaar minus total payments. Each customer's balance must be calculated separately. |
| R4 | New udhaar cannot make the balance greater than the customer's limit. Reaching the exact limit is allowed. |
| R5 | A payment cannot exceed the customer's current balance. |
| R6 | If an action is refused, no data must change and the application must show a clear error message. |
| R7 | Data must remain available after refreshing the page. |
| R8 | Customer search must work by customer name or phone number. Searching must not change customer records, transactions, balances, or saved data. |

## 5. Error Handling

The application must handle rejected actions safely.

When an action is invalid:

- The action must be refused.
- Existing customer and transaction data must remain unchanged.
- The application must return a clear error message.
- The user interface must display that message to the shopkeeper.

A refused transaction must never partially update the data.

## 6. Technical Requirements

The project must follow these technical rules:

- Use HTML, CSS, and JavaScript only.
- Do not install additional packages or dependencies.
- Do not use a build step.
- Use normal script tags, not JavaScript modules.
- Use localStorage for browser-based data persistence.

### File Responsibilities

**index.html**
- Contains the application page structure.
- Provides the user interface.

**ui.js**
- Handles buttons and user interactions.
- Reads form values.
- Calls functions from logic.js.
- Displays success and error messages.
- Saves and loads application data using localStorage.

**logic.js**
- Contains business rules only.
- Handles customer creation, udhaar, payments, balance calculations, and read-only customer search.
- Must not access the DOM.
- Must not access localStorage.

## 7. JavaScript API Requirements

The business logic must expose the following API:

### createKhata(savedData)

Creates the Khata application logic.

- `savedData` is optional.
- When provided, it initializes the application using previously saved data.
- Returns an object containing the functions below.

### addCustomer({ name, phone, limit })

Adds a new customer.

### addUdhaar(phone, amount, date)

Records udhaar for a customer.

### addPayment(phone, amount, date)

Records a payment received from a customer.

### getBalance(phone)

Returns the current balance of the specified customer as a number.

### getData()

Returns the application data that can be saved in localStorage.

### searchCustomers(query)

Returns the customers whose name or phone number contains the query.

- Matching is case-insensitive and supports partial text.
- An empty query returns all customers.
- Must not modify customer records, transactions, balances, or saved data.

### Action Response Format

The three add functions must return one of these formats:

Successful action:

`{ ok: true }`

Rejected action:

`{ ok: false, error: "clear message" }`

## 8. Acceptance Criteria

The application will be considered compliant with the given requirements when:

- A customer can be added with valid information.
- Duplicate phone numbers are rejected.
- Invalid amounts are rejected.
- Udhaar within the customer's limit is accepted.
- Udhaar exceeding the customer's limit is rejected.
- Payments within the current balance are accepted.
- Payments exceeding the current balance are rejected.
- Customer balances are calculated correctly.
- Different customers have separate balances.
- Rejected actions do not change existing data.
- Data remains available after refreshing the page.
- Customers can be found by name or phone number without changing any data.

## 9. Testing Requirements

The following existing tests must remain unchanged:

- T1: Udhaar increases the balance correctly.
- T2: Payment reduces the balance correctly.
- T3: Duplicate phone numbers are rejected.
- T4: Zero and negative amounts are rejected.
- T5: Udhaar exactly up to the limit is accepted.
- T6: Udhaar exceeding the limit is rejected without changing the balance.
- T7: Payment greater than the balance is rejected.
- T8: Different customers have separate balances.

T9 is a new test added after the client change:

- T9: Search does not change customer data, transactions, balances, or saved data.

Do not modify the provided test-tool.js, tests.html, or the given T1–T8 tests in tests.js. T9 may be added at the bottom of tests.js.

## 10. Out of Scope

The following features are not part of this project:

- User login and authentication.
- Online payment processing.
- SMS notifications.

No additional features should be introduced without approval.

## 11. Project Constraints

- Follow the requirements in this specification.
- Keep business logic separate from user interface code.
- Make small, focused changes.
- Complete one task at a time.
- Run relevant tests after implementation tasks.
- Do not modify protected test files.
- Ask for clarification if a requirement is unclear instead of making assumptions.