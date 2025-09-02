const express = require("express");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

connectDB();

app.use(express.json());
app.use(cors());

app.use("/api/students", require("./routes/studentRoutes"));

const PORT = process.env.PORT;

app.listen(PORT, () => console.log("server is running at", { PORT }));
