import { User } from "../models/user.model.js";

// User register controller
const userSignUp = async (req, res) => {
    try {
        const { firstname, lastname, email, username, password } = req.body;
        const userExist = await User.findOne({ email });

        if (userExist) {
            res.status(401).json({ msg: "User already exist." })
        }

        const userCreated = await User.create({ firstname, lastname, email, username, password });
        
        res.status(200).json({
            msg: "User registration successfully.",
            token: await userCreated.generatedToken(),
            userId: userCreated._id.toString()
        });
    } catch (error) {
        res.status(401).json({ msg: "Error from user signup...", error });
        console.log("Error from user signup...");
    }
}

export default { userSignUp }