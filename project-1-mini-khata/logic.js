// Business logic for Mini Khata

function createKhata(savedData) {
  // Initialize data from savedData or start fresh
  let data = savedData && savedData.customers ? savedData : { customers: [] };

  // Helper: find customer by phone
  function findCustomer(phone) {
    return data.customers.find(c => c.phone === phone);
  }

  // Helper: calculate balance for a customer
  function calculateBalance(customer) {
    let balance = 0;
    for (const t of customer.transactions) {
      if (t.type === "udhaar") balance += t.amount;
      else if (t.type === "payment") balance -= t.amount;
    }
    return balance;
  }

  // Add a new customer
  function addCustomer({ name, phone, limit }) {
    // Validate required fields
    if (!name || !phone || limit === undefined || limit === null) {
      return { ok: false, error: "Name, phone, and limit are required" };
    }
    // Validate limit is a positive whole number
    if (!Number.isInteger(limit) || limit <= 0) {
      return { ok: false, error: "Limit must be a positive whole number" };
    }
    // Check for duplicate phone
    if (findCustomer(phone)) {
      return { ok: false, error: "Phone number already exists" };
    }

    // Add customer
    data.customers.push({
      name,
      phone,
      limit,
      transactions: []
    });
    return { ok: true };
  }

  // Add udhaar transaction
  function addUdhaar(phone, amount, date) {
    const customer = findCustomer(phone);
    if (!customer) {
      return { ok: false, error: "Customer not found" };
    }
    // Validate amount
    if (!Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: "Amount must be a positive whole number" };
    }
    // Check limit
    const currentBalance = calculateBalance(customer);
    if (currentBalance + amount > customer.limit) {
      return { ok: false, error: "Udhaar exceeds limit" };
    }

    customer.transactions.push({ type: "udhaar", amount, date });
    return { ok: true };
  }

  // Add payment transaction
  function addPayment(phone, amount, date) {
    const customer = findCustomer(phone);
    if (!customer) {
      return { ok: false, error: "Customer not found" };
    }
    // Validate amount
    if (!Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: "Amount must be a positive whole number" };
    }
    // Check balance
    const currentBalance = calculateBalance(customer);
    if (amount > currentBalance) {
      return { ok: false, error: "Payment exceeds balance" };
    }

    customer.transactions.push({ type: "payment", amount, date });
    return { ok: true };
  }

  // Get balance for a customer
  function getBalance(phone) {
    const customer = findCustomer(phone);
    if (!customer) return 0;
    return calculateBalance(customer);
  }

  // Get data for persistence
  function getData() {
    // Return a deep copy to prevent external mutation
    return JSON.parse(JSON.stringify(data));
  }

  // Search customers by name or phone number (read-only).
  function searchCustomers(query) {
    const q = String(query == null ? "" : query).trim().toLowerCase();
    const matches = data.customers.filter(function (customer) {
      if (!q) return true;
      return String(customer.name).toLowerCase().indexOf(q) !== -1 ||
             String(customer.phone).toLowerCase().indexOf(q) !== -1;
    });
    // Return copies so callers cannot change the stored records.
    return JSON.parse(JSON.stringify(matches));
  }

  // Return the public API
  return {
    addCustomer,
    addUdhaar,
    addPayment,
    getBalance,
    getData,
    searchCustomers
  };
}