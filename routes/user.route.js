const express = require('express');
const route = express.Router();
const users = require('../controller/user.cont')

route.get('/getallusers', users.getAllUsers)
route.get('/getallusers/:email', users.getOne)
route.patch('/updateuser/:email', users.updateUser)
route.delete('/deleteuser/:email', users.deleteUser)
route.post('/signup', users.signUp)
route.post('/login', users.login)

module.exports = route