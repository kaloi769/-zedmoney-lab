let balance = 2500;

let transactions = [];

let selectedService = "";


// GENERATE TRANSACTION REFERENCE

function generateReference() {

    return "ZM" + Date.now() + Math.floor(Math.random() * 1000);

}


// SELECT WALLET SERVICE

function demoAction(service) {

    selectedService = service;

    document.getElementById("serviceForm").hidden = false;

    document.getElementById("formTitle").innerText = service;

    let phone = document.getElementById("servicePhone");

    let phoneLabel = document.getElementById("phoneLabel");

    let phoneRequired = ["Send Money", "Receive Money", "Withdraw"];

    if (phoneRequired.includes(service)) {

        phoneLabel.innerText = "Demo Phone Number";

        phone.placeholder = "Enter fictional phone number";

        phone.required = true;

        phone.hidden = false;

        phoneLabel.hidden = false;

    }

    if (service === "Buy Airtime" || service === "Pay Bills") {

        phoneLabel.hidden = true;

        phone.hidden = true;

        phone.required = false;

    }

    document.getElementById("serviceResult").innerText = "";

}


// CREATE TRANSACTION

function createTransaction(type, phone, amount) {

    let transaction = {

        reference: generateReference(),

        type: type,

        phone: phone,

        amount: amount,

        status: "SIMULATED SUCCESS",

        date: new Date().toLocaleString()

    };

    transactions.unshift(transaction);

    displayTransactions();

}


// DISPLAY TRANSACTIONS

function displayTransactions() {

    let list = document.getElementById("transactionList");

    list.innerHTML = "";

    if (transactions.length === 0) {

        list.innerHTML = '<p class="empty">No transactions yet.</p>';

        return;

    }

    transactions.forEach(function(transaction) {

        let item = document.createElement("div");

        item.className = "transaction-item";

        let isIncoming = transaction.type === "Money Received";

        let sign = isIncoming ? "+" : "-";

        let amountClass = isIncoming ? "received" : "sent";

        item.innerHTML = `

            <div class="transaction-details">

                <h4>${transaction.type}</h4>

                <p>${transaction.date}</p>

                <p class="status">${transaction.status}</p>

                <button class="view-button"
                    onclick="viewTransaction('${transaction.reference}')">
                    View
                </button>

            </div>

            <div class="transaction-amount ${amountClass}">

                ${sign} ZMW ${transaction.amount.toFixed(2)}

            </div>

        `;

        list.appendChild(item);

    });

}


// VIEW TRANSACTION

function viewTransaction(reference) {

    let transaction = transactions.find(function(item) {

        return item.reference === reference;

    });

    if (!transaction) return;

    document.getElementById("detailsSection").hidden = false;

    document.getElementById("transactionDetails").innerHTML = `

        <p><strong>Reference:</strong> ${transaction.reference}</p>

        <p><strong>Type:</strong> ${transaction.type}</p>

        <p><strong>Phone:</strong> ${transaction.phone || "Not applicable"}</p>

        <p><strong>Amount:</strong> ZMW ${transaction.amount.toFixed(2)}</p>

        <p><strong>Status:</strong> ${transaction.status}</p>

        <p><strong>Date:</strong> ${transaction.date}</p>

    `;

}


// CLOSE DETAILS

function closeDetails() {

    document.getElementById("detailsSection").hidden = true;

}


// HANDLE WALLET FORM

document.getElementById("walletForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let phone = document.getElementById("servicePhone").value.trim();

    let amount = Number(document.getElementById("serviceAmount").value);

    let result = document.getElementById("serviceResult");

    let needsPhone = ["Send Money", "Receive Money", "Withdraw"].includes(selectedService);

    if (!Number.isFinite(amount) || amount <= 0) {

        result.innerText = "Enter a valid amount.";

        return;

    }

    if (needsPhone && !/^\+?[0-9]{9,15}$/.test(phone)) {

        result.innerText = "Enter a valid fictional phone number.";

        return;

    }


    

    if (selectedService === "Send Money") {

        if (amount > balance) {

            result.innerText = "Insufficient demo balance.";

            return;

        }

        balance -= amount;

        createTransaction("Money Sent", phone, amount);

    }


    

    else if (selectedService === "Receive Money") {

        balance += amount;

        createTransaction("Money Received", phone, amount);

    }


    // WITHDRAW

    else if (selectedService === "Withdraw") {

        if (amount > balance) {

            result.innerText = "Insufficient demo balance.";

            return;

        }

        balance -= amount;

        createTransaction("Money Withdrawn", phone, amount);

    }


    // BUY AIRTIME

    else if (selectedService === "Buy Airtime") {

        if (amount > balance) {

            result.innerText = "Insufficient demo balance.";

            return;

        }

        balance -= amount;

        createTransaction("Airtime Purchased", "", amount);

    }


    // PAY BILLS

    else if (selectedService === "Pay Bills") {

        if (amount > balance) {

            result.innerText = "Insufficient demo balance.";

            return;

        }

        balance -= amount;

        createTransaction("Bill Payment", "", amount);

    }


    // UPDATE BALANCE

    document.getElementById("balance").innerText =

        "ZMW " + balance.toFixed(2);


    result.innerText =

        selectedService + " completed successfully in DEMO mode!";


    this.reset();

});