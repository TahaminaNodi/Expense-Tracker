let expenses = [];
let total = 0;

function addExpense() {
    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);

    if (title === "" || amount <= 0) {
        alert("Please enter a valid title and amount.");
        return;
    }

    const expense = { id: Date.now(), title, amount };
    expenses.push(expense);

    total += amount;
    document.getElementById("total").innerText = total;

    displayExpenses();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
}

function displayExpenses() {
    const list = document.getElementById("expense-list");
    list.innerHTML = "";

    expenses.forEach(exp => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${exp.title} - $${exp.amount}
            <button class="delete-btn" onclick="deleteExpense(${exp.id})">X</button>
        `;
        list.appendChild(li);
    });
}

function deleteExpense(id) {
    const exp = expenses.find(e => e.id === id);
    total -= exp.amount;

    expenses = expenses.filter(e => e.id !== id);

    document.getElementById("total").innerText = total;
    displayExpenses();
}
