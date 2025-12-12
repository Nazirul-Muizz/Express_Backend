const express = require('express');
const router = express.Router();

router.get("/page", (req, res) => {
    res.send("User Page");
})

router.get("/", (req, res) => {
    req.params.id;
    res.send("User ID: " + req.params.id);
})

router.put("/", (req, res) => {
    res.send("User Created");
})

router
    .route('/:id')
    .get((req, res) => {
        req.params.id;
        res.send(`User with ID: ${req.params.id}`);
    })
    .put((req, res) => {
        res.send("Create User");
    });


module.exports = router;