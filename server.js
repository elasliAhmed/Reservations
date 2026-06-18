const express = require("express");
const dotenv = require("dotenv");
const connectDatabase = require("./src/config/database");
const studentRoutes = require("./src/routes/studentRoutes");

const app = express();
dotenv.config();

app.use(express.json());
connectDatabase();
app.use("/students", studentRoutes);

app.listen(process.env.PORT, () => {
	console.log("server running on port " + process.env.PORT);
});

module.exports = app;
