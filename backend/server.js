const express = require("express");

const app = express();

const PORT = 3000;

// Starting wallet balance
let walletBalance = 2500;
// Store simulated transaction records
let transactions = [];

// Middleware
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.send("Welcome to ZedMoney Backend!");
});

// Wallet balance API
app.get("/balance", (req, res) => {
    res.json({
        success: true,
        balance: walletBalance,
        currency: "ZMW"
    });
});

// Send money simulation API
app.post("/send-money", (req, res) => {

    const amount = Number(req.body.amount);
    const recipient = req.body.recipient;

    // Validate amount
    if (!Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid amount greater than zero."
        });
    }


    // Validate recipient
    if (typeof recipient !== "string" || recipient.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Recipient name is required."
        });
    }

    // Check wallet balance
    if (amount > walletBalance) {
        return res.status(400).json({
            success: false,
            message: "Insufficient funds. Your wallet balance is too low."
        });
    }

    // Deduct money from wallet
    walletBalance -= amount;
// Save transaction details
const transaction = {
    id: transactions.length + 1,
    recipient: recipient.trim(),
    amount: amount,
    currency: "ZMW",
    date: new Date().toLocaleString()
};

transactions.push(transaction);
    // Successful transaction simulation
    res.json({
        success: true,
        message: `ZMW ${amount} simulated for ${recipient.trim()}`,
        remainingBalance: walletBalance
    });

});

// Transaction history API
app.get("/transactions", (req, res) => {
    res.json({
        success: true,
        totalTransactions: transactions.length,
        transactions: transactions
    });
});
 // start the server
app.listen(PORT, () => {
    console.log(`ZedMoney server running on port ${PORT}`);
});