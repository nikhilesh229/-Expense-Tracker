
const form = document.getElementById("expenseForm");
const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

let expenses = [];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);

    if (name === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details!");
        return;
    }

    expenses.push({
        id: Date.now() + Math.random(),
        name: name,
        amount: amount
    });

    form.reset();
    displayExpenses();
});

function displayExpenses() {
    expenseList.innerHTML = "";

    let total = 0;

    if (expenses.length === 0) {
        expenseList.innerHTML =
            '<li class="empty">No expenses added yet.</li>';
    }

    expenses.forEach(function(expense) {
        total += expense.amount;

        const li = document.createElement("li");

        const name = document.createElement("span");
        name.className = "expense-name";
        name.textContent = expense.name;

        const amount = document.createElement("span");
        amount.className = "expense-amount";
        amount.textContent = "₹" + expense.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            expenses = expenses.filter(function(item) {
                return item.id !== expense.id;
            });

            displayExpenses();
        });

        li.append(name, amount, deleteButton);
        expenseList.appendChild(li);
    });

    totalDisplay.textContent = "₹" + total.toFixed(2);
}
