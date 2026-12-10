// ui.js — User interaction and localStorage for Mini Khata

// The application logic instance.
// (Saved data will be loaded from localStorage in a later task.)
const khata = createKhata();

// Display a success or error message to the shopkeeper.
function showMessage(type, text) {
  const box = document.getElementById("messages");
  box.innerHTML = "";
  const p = document.createElement("p");
  p.className = "msg " + type;
  p.textContent = text;
  box.appendChild(p);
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
  } else {
    showMessage("error", result.error);
  }
});