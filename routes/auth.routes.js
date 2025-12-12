const express = require("express");
const loggerMiddleware = require("../middleware/logger.middleware")
const authMiddleware = require("../middleware/auth.middleware")
const router = express.Router();

router.post( "/register", (req, res) => {
    res.sendStatus(200).send("Registration Successful")
})

router.post("/login", (req, res) => {
    res.sendStatus(200).send("Login Successful")
})

module.exports = router;

