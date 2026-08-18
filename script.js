let expenses = [];

let totalIncome = 0;


// LOGIN

function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {

        alert("Please enter email and password");

        return;
    }

    document.getElementById("authPage")
        .classList.add("hidden");

    document.getElementById("dashboard")
        .classList.remove("hidden");
}


// SIGN UP

function signup() {

    const email =
        document.getElementById("signupEmail").value;

    const password =
        document.getElementById("signupPassword").value;

    if (email === "" || password === "") {

        alert("Please fill all fields");

        return;
    }

    alert("Account created successfully!");

    showLogin();
}


// SHOW SIGNUP

function showSignup() {

    document.getElementById("authPage")
        .classList.add("hidden");

    document.getElementById("signupPage")
        .classList.remove("hidden");
}


// SHOW LOGIN

function showLogin() {

    document.getElementById("signupPage")
        .classList.add("hidden");

    document.getElementById("authPage")
        .classList.remove("hidden");
}


// LOGOUT

function logout() {

    document.getElementById("dashboard")
        .classList.add("hidden");

    document.getElementById("authPage")
        .classList.remove("hidden");
}


// OPEN EXPENSE FORM

function openExpenseForm() {

    document.getElementById("expenseForm")
        .classList.remove("hidden");
}


// CLOSE EXPENSE FORM

function closeExpenseForm() {

    document.getElementById("expenseForm")
        .classList.add("hidden");
}


// ADD EXPENSE

function addExpense() {

    const name =
        document.getElementById("expenseName").value;

    const amount =
        Number(document.getElementById("expenseAmount").value);

    const category =
        document.getElementById("expenseCategory").value;

    const date =
        document.getElementById("expenseDate").value;


    if (
        name === "" ||
        amount <= 0 ||
        category === "" ||
        date === ""
    ) {

        alert("Please fill all expense details");

        return;
    }


    const newExpense = {

        name: name,

        amount: amount,

        category: category,

        date: date

    };


    expenses.push(newExpense);


    updateDashboard();

    closeExpenseForm();


    // Clear form

    document.getElementById("expenseName").value = "";

    document.getElementById("expenseAmount").value = "";

    document.getElementById("expenseCategory").value = "";

    document.getElementById("expenseDate").value = "";
}


// UPDATE DASHBOARD

function updateDashboard() {

    let totalExpense = 0;


    expenses.forEach(function(expense) {

        totalExpense += expense.amount;

    });


    const balance =
        totalIncome - totalExpense;


    document.getElementById("income")
        .innerText = "₹" + totalIncome;

    document.getElementById("expense")
        .innerText = "₹" + totalExpense;

    document.getElementById("balance")
        .innerText = "₹" + balance;


    displayExpenses();

}


// DISPLAY EXPENSES

function displayExpenses() {

    const recent =
        document.getElementById("recentExpenses");

    const history =
        document.getElementById("expenseHistory");


    recent.innerHTML = "";

    history.innerHTML = "";


    if (expenses.length === 0) {

        recent.innerHTML =
            '<p class="empty">No expenses added yet.</p>';

        history.innerHTML =
            '<p class="empty">No expense history.</p>';

        return;
    }


    expenses.forEach(function(expense) {

        const item = document.createElement("div");

        item.className = "expense-item";


        item.innerHTML = `

            <div>

                <strong>
                    ${expense.name}
                </strong>

                <br>

                <small>
                    ${expense.category} • ${expense.date}
                </small>

            </div>

            <div class="amount">
                - ₹${expense.amount}
            </div>

        `;


        history.appendChild(item);

    });


    // Recent 5 expenses

    expenses
        .slice(-5)
        .reverse()
        .forEach(function(expense) {

            const item =
                document.createElement("div");

            item.className = "expense-item";


            item.innerHTML = `

                <div>

                    <strong>
                        ${expense.name}
                    </strong>

                    <br>

                    <small>
                        ${expense.category} • ${expense.date}
                    </small>

                </div>

                <div class="amount">
                    - ₹${expense.amount}
                </div>

            `;


            recent.appendChild(item);

        });

}