const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log(`DB Connected ✅ `.bgGreen.white)
    } catch (error) {
        console.log(`Error in DB connection : ${error}`.bgRed.white)
    }
}

module.exports = connectDB