const Contact = require("../models/contact.model")


const contactForm = async (req, res, next) => {
    try {
        const response = req.body;
        await Contact.create(response);
        return res.status(200).json({ message: "Message send Successfully." })
    } catch (error) {
        // return res.status(400).json({message: error})
        next({ message: error.errors })
    }
}

module.exports = contactForm;