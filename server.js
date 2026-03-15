const express = require("express");
const colors = require("colors");
const morgan = require("morgan");
const dotenv = require("dotenv").config();
const app = express();
const PORT = process.env.PORT;
const connDB = require("./config/mongoDb");
const userRoute = require('./routes/user.route')

app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
connDB();

app.get('/', (req, res) => {
    return res.status(200).send("<h1>hello</h1>");
})

app.use('/user', userRoute);

app.listen(PORT, () => {
    console.log(`Server is listening on PORT : ${PORT}`.bgGreen.white);
})