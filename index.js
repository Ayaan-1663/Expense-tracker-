const form = document.getElementById("transaction-form");
const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

const incomeList = document.getElementById("income-list");
const expenseList = document.getElementById("expense-list");

let income = 0;
let expense = 0;

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const description = descInput.value.trim();
  const amountValue = parseFloat(amountInput.value);
  const type = typeInput.value;

  if (description === "" || isNaN(amountValue) || amountValue <= 0) {
    alert("Please enter valid description and amount!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = `${description} - ₹${amountValue}`;
  li.classList.add("list-group-item", type);

  if (type === "income") {
    income += amountValue;
    incomeList.appendChild(li);
  } else {
    expense += amountValue;
    expenseList.appendChild(li);
  }

  const balance = income - expense;

  balanceEl.textContent = "₹" + balance;
  incomeEl.textContent = "₹" + income;
  expenseEl.textContent = "₹" + expense;

  form.reset();
});
