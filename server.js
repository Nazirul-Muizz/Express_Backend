console.log("Server is running...");

require('dotenv').config();
const express = require("express");
const connectDb = require('./config/db');
const app = express();

connectDb();

const userRouter = require("./routes/user.routes");
const authRouter = require("./routes/auth.routes")

app.use("/user", userRouter);   
app.use("/auth", authRouter);

app.listen(3000);

