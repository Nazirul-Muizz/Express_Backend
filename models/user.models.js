
const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    email : {
        type: String,
        required: [true, 'Please add an email'],
        trim: true,
        unique: true,
        lowercase: true,
        match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Please use a valid email']
    },
    password: {
        type: String,
        required: [true, 'Please add a password'],
        trim: true,
    }
})