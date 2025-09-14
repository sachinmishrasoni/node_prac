import mongoose from "mongoose";

const URI = 'mongodb://127.0.0.1:27017/todonotes';

export const connectDB = async() => {
    try {
        await mongoose.connect(URI);
        console.log('Database connected sucessfully...')
    } catch (error) {
        console.log('Database connection failed...!!!', error);
        process.exit(1);
    }
};