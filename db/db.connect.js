const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
require("dotenv").config();

const mongoUri = process.env.MONGODB;

const initializeDatabase = async () => {
    await mongoose
        .connect(mongoUri)
        .then(() => console.log("Connected to the database."))
        .catch((error) => console.log("Error in connecting to the database.", error))
};

module.exports = { initializeDatabase };