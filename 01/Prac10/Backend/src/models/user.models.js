const { default: mongoose } = require("mongoose");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    mobile: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true
    },
    isAdmin: {
        type: Boolean,
        default: false
    }
});

// Hashing Password
userSchema.pre('save', async function (next) {

    if (!this.isModified('password')) {
        next()
    }

    try {
        const hashPassword = await bcrypt.hash(this.password, 10);
        this.password = hashPassword;
    } catch (err) {
        next(err);
    }
});

// Jwt Token
userSchema.methods.generateToken = async function () {
    try {
        return jwt.sign(
            {
                userId: this._id.toString(),
                email: this.email,
                isAdmin: this.isAdmin
            },
            process.env.JWT_SECRET_KEY,
            { expiresIn: '30d' }
        )
    } catch (err) {
        console.log(err)
    }
};

// Password valid or not
userSchema.methods.isValidPassword = async function (password) {
    return bcrypt.compare(password, this.password)
}

const User = mongoose.model('User', userSchema);

module.exports = User;