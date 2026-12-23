let expenses = [];

function addExpense() {

    let name = document.getElementById("expenseName").value;
    let amount = Number(document.getElementById("expenseAmount").value);
    let category = document.getElementById("category").value;

    if (name == "" || amount <= 0) {
        alert("Please enter valid expense details");
        return;
    }

    let expense = {
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    displayExpenses();

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}

function displayExpenses() {

    let list = document.getElementById("expenseList");

    list.innerHTML = "";

    for (let i = 0; i < expenses.length; i++) {

        list.innerHTML +=
            "<div class='expense'>" +
            "<b>" + expenses[i].name + "</b><br>" +
            "Amount: ₹" + expenses[i].amount + "<br>" +
            "Category: " + expenses[i].category +
            "</div>";
    }

    calculateTotal();
}

function calculateTotal() {

    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total = total + expenses[i].amount;
    }

    document.getElementById("totalExpense").innerText = total;

    let income = Number(document.getElementById("income").value);

    let savings = income - total;

    document.getElementById("savings").innerText = savings;
}

function showReport() {

    let income = Number(document.getElementById("income").value);

    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total = total + expenses[i].amount;
    }

    let savings = income - total;

    let report = "";

    if (savings > 0) {
        report = "Good! You are saving ₹" + savings;
    }
    else if (savings == 0) {
        report = "Your income and expenses are equal.";
    }
    else {
        report = "Warning! Your expenses are more than your income.";
    }

    document.getElementById("report").innerText = report;
}