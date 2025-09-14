const mongoose = require('mongoose');

const URI = 'mongodb://127.0.0.1:27017/mernPract01';

const connectDB = async () => {
    try {
        const response = await mongoose.connect(URI);
        console.log('Database Conntected Succesfully.');
    } catch (error) {
        console.log("Database Connection Failed !!!...", error);
        process.exit(1);
    }
}

module.exports = connectDB;