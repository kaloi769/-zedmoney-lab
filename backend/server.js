const express = require("express");

const app = express();

const PORT = 3000;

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
        balance: 2500,
        currency: "ZMW"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`ZedMoney server running on port ${PORT}`);
});