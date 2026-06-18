const express = require("express");
const dotenv = require("dotenv");
const connectDatabase = require("./src/config/database");

const app = express();
dotenv.config();

app.use(express.json());
connectDatabase();

app.listen(process.env.PORT, () => {
  console.log("server running on port " + process.env.PORT);
});

module.exports = app;
