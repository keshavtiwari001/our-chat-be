const User = require('../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()

        if (!users || users.length == 0) {
            return res.status(200).json({ message: "No users found" })
        }

        return res.status(200).json({ users: users })
    } catch (error) {
        console.log(`Error in getting all users : ${error}`.bgBlack.white)
        return res.status(500).json({ message: "Server Error !" })
    }
}

const getOne = async (req, res) => {
    try {
        const { email } = req.params.email
        const user = await User.findOne(email)

        if (!user) {
            return res.status(200).json({ message: "No user found with this email" })
        }

        return res.status(200).json({ user: user })
    } catch (error) {
        console.log(`Error in getting user : ${error}`.bgBlack.white)
        return res.status(500).json({ message: "Server Error !" })
    }
}

const updateUser = async (req, res) => {
    try {
        const email = req.params.email
        if (!email) {
            return res.status(500).json({ message: "this user not found!" })
        }
        const userData = req.body
        const updatedUser = await User.findOneAndUpdate(email, userData)

        return res.status(200).json({ updatedUser })
    } catch (error) {
        console.log(`Error while updating user : ${error}`.bgBlack.white)
        return res.status(500).json({ message: "Server Error !" })
    }
}

const deleteUser = async (req, res) => {
    try {
        const email = req.params.email
        if (!email) {
            return res.status(500).json({ message: "this user not found!" })
        }
        const userData = req.body
        const deleteUser = await User.findOneAndDelete(email)

        return res.status(200).json({ deleteUser })
    } catch (error) {
        console.log(`Error while delete user : ${error}`.bgBlack.white)
        return res.status(500).json({ message: "Server Error !" })
    }
}

const signUp = async (req, res) => {
    try {
        const { username, email, password } = req.body
        if (!username || !email || !password) {
            return res.status(200).json({ message: "Please fill all required fields" })
        }

        const checkexisting = await User.findOne({ email })
        if (checkexisting) {
            return res.status(200).json({ message: "User already exists with this email, Please log in" })
        }

        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(password, salt)

        const newUser = new User({
            username, email, password: hashed
        })

        await newUser.save()

        // generate token
        const token = jwt.sign({ id: newUser._id, email: email },
            process.env.JWT_SECRET, { expiresIn: "1d" }
        )

        return res.status(200).json({ message: "User Created", token, newUser })
    } catch (error) {
        console.log(`Error while creating user : ${error}`.bgBlack.white)
        return res.status(500).json({ message: "Server Error !" })
    }

}

const login = async (req, res) => {
    try {
        const { email, password } = req.body
        const checkexisting = await User.findOne({ email })
        if (!checkexisting) {
            return res.status(200).json({ message: "User not exists, Please Sign up" })
        }

        // compare password
        const comparePass = await bcrypt.compare(password, checkexisting.password)
        if (!comparePass) {
            return res.status(200).json({ message: "incorrect password" })
        }

        const token = jwt.sign(
            {id: checkexisting._id, email: checkexisting.email},
            process.env.JWT_SECRET, {expiresIn:"1d"}
        )

        return res.status(200).json({message: "Login", token })

    } catch (error) {
        console.log(`Error while login : ${error}`.bgBlack.white)
        return res.status(500).json({ message: "Server Error !" })
    }
}

module.exports = { getAllUsers, getOne, updateUser, deleteUser, signUp, login }