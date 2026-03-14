const balance = document.getElementById("balance");
const incomeEl = document.getElementById("money-plus");
const expenseEl = document.getElementById("money-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Add transaction
form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (text.value === "" || amount.value === "") {
        alert("Please enter expense name and amount");
        return;
    }

    const transaction = {
        id: Date.now(),
        name: text.value,
        amount: parseFloat(amount.value)
    };

    transactions.push(transaction);

    updateLocalStorage();
    displayTransactions();

    text.value = "";
    amount.value = "";
});

// Display transactions
function displayTransactions() {
    list.innerHTML = "";

    transactions.forEach((transaction) => {
        const li = document.createElement("li");

        li.classList.add(transaction.amount < 0 ? "minus" : "plus");

        li.innerHTML = `
      ${transaction.name}
      <span>₹${transaction.amount}</span>
      <button onclick="editTransaction(${transaction.id})">Edit</button>
      <button onclick="deleteTransaction(${transaction.id})">X</button>
    `;

        list.appendChild(li);
    });

    updateBalance();
}

// Update balance
function updateBalance() {
    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((acc, item) => acc + item, 0);
    const income = amounts.filter(a => a > 0).reduce((acc, a) => acc + a, 0);
    const expense = amounts.filter(a => a < 0).reduce((acc, a) => acc + a, 0);

    balance.innerText = `₹${total}`;
    incomeEl.innerText = `+₹${income}`;
    expenseEl.innerText = `-₹${Math.abs(expense)}`;
}

// Delete transaction
function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);

    updateLocalStorage();
    displayTransactions();
}

// Edit transaction
function editTransaction(id) {
    const transaction = transactions.find(t => t.id === id);

    const newName = prompt("Edit expense name:", transaction.name);
    const newAmount = prompt("Edit amount:", transaction.amount);

    if (newName !== null && newAmount !== null) {
        transaction.name = newName;
        transaction.amount = parseFloat(newAmount);

        updateLocalStorage();
        displayTransactions();
    }
}

// Local storage
function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Initialize
displayTransactions();