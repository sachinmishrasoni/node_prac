const User = require("../models/user.models");

// for users
const users = (req, res) => {
    try {
        res.send('This is users page.')
    } catch (error) {
        console.log('Some Error from userSingUp')
    }
};

// User SignUp Controllers
const userSignUp = async (req, res) => {
    try {
        const { name, email, mobile, password } = req.body;
        const userExit = await User.findOne({ email })
        if (userExit) {
            return res.send('user already exit');
        }

        // Hashing Password
        // const hashPassword = await bcrypt.hash(password, 10);

        const userCreated = await User.create({ name, email, mobile, password });

        res.json({
            'message': 'User Added Successfully.',
            'token': await userCreated.generateToken(),
            'userId': userCreated._id.toString()
        })

    } catch (error) {
        console.log('Some Error from userSingUp');
        res.send(error)
    }
};

// User SignIn Controllers
const userSignIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userExit = await User.findOne({ email });

        if (!userExit) return res.status(400).json({ "massage": 'User not found.' });

        const isPasswordValid = await userExit.isValidPassword(password);

        if (isPasswordValid) {
            res.status(200).json({
                "message": "Log In Successfully.",
                'token': await userExit.generateToken(),
                'userId': userExit._id.toString()
            })
        } else {
            res.status(400).json({
                "message": "Invalid email or password."
            })
        }
    } catch (error) {
        res.status(400).json({
            "message": "Some Error from userSingIn."
        });
    }
};

module.exports = { users, userSignUp, userSignIn };