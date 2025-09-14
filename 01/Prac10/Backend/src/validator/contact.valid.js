const { z } = require('zod');

const contactSchema = z.object({
    name: z
        .string({ required_error: 'Name is required.' })
        .min(3, { message: "Name must be grater than 3 character." })
        .max(50, { message: "Name must be less character." }),
    email: z
        .string({ required_error: 'Email is required.' })
        .trim()
        .email()
        .min(3, { message: "Email must be grater than 3 character." })
        .max(50, { message: "Email must be less character." }),
    message: z
        .string({ required_error: 'Message is requierd.' })
        .min(10, { message: "Please Enter a valid message." })
        .max(500, { message: "Please Enter a valid message." })
})

module.exports = contactSchema;