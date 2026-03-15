const mongoose = require('mongoose')
// const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const userSchema = new mongoose.Schema({

    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profilePicture: { type: String },
    bio: { type: String },
    followers: [
        { type: mongoose.Schema.Types.ObjectId, ref: "Users" }
    ],
    following: [
        { type: mongoose.Schema.Types.ObjectId, ref: "Users" }
    ]
},

    { timestamps: true, versionKey: false }
)

module.exports = mongoose.model("Users", userSchema)