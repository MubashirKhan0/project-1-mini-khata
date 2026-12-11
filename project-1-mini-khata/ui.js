// ui.js — User interaction and localStorage for Mini Khata

const STORAGE_KEY = "miniKhataData";

// Load saved data from localStorage, if any.
function loadSavedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

// Save the current application data to localStorage.
function saveKhata() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(khata.getData()));
  } catch (e) {
    // If saving fails, keep working with the in-memory data.
  }
}

// The application logic instance, restored from saved data when available.
const khata = createKhata(loadSavedData());

// Display a success or error message to the shopkeeper.
function showMessage(type, text) {
  const box = document.getElementById("messages");
  box.innerHTML = "";
  const p = document.createElement("p");
  p.className = "msg " + type;
  p.textContent = text;
  box.appendChild(p);
}

// Read the current search query entered by the shopkeeper.
function getSearchQuery() {
  return document.getElementById("customer-search").value.trim();
}

// Display every customer with their current balance.
function renderCustomers() {
  const container = document.getElementById("customers-container");
  const emptyMessage = document.getElementById("search-empty");
  const query = getSearchQuery();

  container.innerHTML = "";

  // Ask the business logic for matches; an empty query returns everyone.
  const matches = khata.searchCustomers(query);

  if (matches.length === 0) {
    if (!query) {
      emptyMessage.hidden = true;
      const p = document.createElement("p");
      p.textContent = "No customers yet.";
      container.appendChild(p);
    } else {
      emptyMessage.hidden = false;
    }
    return;
  }
  emptyMessage.hidden = true;

  matches.forEach(function (customer) {
    const row = document.createElement("div");
    row.className = "customer-row";

    const nameSpan = document.createElement("span");
    nameSpan.className = "customer-name";
    nameSpan.textContent = customer.name + " (" + customer.phone + ")";

    const balance = khata.getBalance(customer.phone);
    const balanceSpan = document.createElement("span");
    balanceSpan.className = "customer-balance" + (balance > 0 ? "" : " positive");
    balanceSpan.textContent = "Rs " + balance;

    row.appendChild(nameSpan);
    row.appendChild(balanceSpan);
    container.appendChild(row);
  });
}

// Customer form: read entered values and call addCustomer().
document.getElementById("btn-add-customer").addEventListener("click", function () {
  const name = document.getElementById("cust-name").value.trim();
  const phone = document.getElementById("cust-phone").value.trim();
  const limitValue = document.getElementById("cust-limit").value;
  const limit = limitValue === "" ? NaN : Number(limitValue);

  const result = khata.addCustomer({ name: name, phone: phone, limit: limit });

  if (result.ok) {
    showMessage("success", "Customer added successfully.");
    document.getElementById("cust-name").value = "";
    document.getElementById("cust-phone").value = "";
    document.getElementById("cust-limit").value = "";
    saveKhata();
    renderCustomers();
  } else {
    showMessage("error", result.error);
  }
});

// Udhaar form: read entered values and call addUdhaar().
document.getElementById("btn-add-udhaar").addEventListener("click", function () {
  const phone = document.getElementById("udhaar-phone").value.trim();
  const amountValue = document.getElementById("udhaar-amount").value;
  const amount = amountValue === "" ? NaN : Number(amountValue);
  const date = document.getElementById("udhaar-date").value;

  const result = khata.addUdhaar(phone, amount, date);

  if (result.ok) {
    showMessage("success", "Udhaar recorded successfully.");
    document.getElementById("udhaar-phone").value = "";
    document.getElementById("udhaar-amount").value = "";
    document.getElementById("udhaar-date").value = "";
    saveKhata();
    renderCustomers();
  } else {
    showMessage("error", result.error);
  }
});

// Payment form: read entered values and call addPayment().
document.getElementById("btn-add-payment").addEventListener("click", function () {
  const phone = document.getElementById("payment-phone").value.trim();
  const amountValue = document.getElementById("payment-amount").value;
  const amount = amountValue === "" ? NaN : Number(amountValue);
  const date = document.getElementById("payment-date").value;

  const result = khata.addPayment(phone, amount, date);

  if (result.ok) {
    showMessage("success", "Payment recorded successfully.");
    document.getElementById("payment-phone").value = "";
    document.getElementById("payment-amount").value = "";
    document.getElementById("payment-date").value = "";
    saveKhata();
    renderCustomers();
  } else {
    showMessage("error", result.error);
  }
});

// Filter the customer list as the shopkeeper types.
document.getElementById("customer-search").addEventListener("input", renderCustomers);

// Show the customer list when the page opens.
renderCustomers();