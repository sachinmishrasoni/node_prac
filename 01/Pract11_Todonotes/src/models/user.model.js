import mongoose from "mongoose";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
        minLength: [3, "First name invalid lower than 3 char."]
    },
    lastname: {
        type: String,
        required: true,
        minLength: [3, "Last name invalid lower than 3 char."]
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    username: {
        type: String,
        required: true,
        unique: true,
        minLength: [6, "Username must be grater than 6 char."],
        maxLength: [12, "Username must be lower than 12 char."]
    },
    password: {
        type: String,
        required: true,
        minLength: [6, "Password must be grater than 6 char."],
        maxLength: [12, "Password must be lower than 12 char."]
    }
});

userSchema.pre("save", async function (next) {
    if (!this.isModified('password')) return next();
    try {
        const saltRound = await bcrypt.genSalt(10);
        const hash_pwd = await bcrypt.hash(this.password, saltRound);
        this.password = hash_pwd;

    } catch (error) {
        next(error);
    }
});

userSchema.method.generateAuthToken = async function () {
    try {
        const token = jwt.sign(
            {
                userId: this._id.toString(),
                email: this.email,
                isAdmin: this.isAdmin
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn: '1d'
            }
        );
        return token;
    } catch (error) {
        throw error
    }
};

export const User = mongoose.model("User", userSchema);
