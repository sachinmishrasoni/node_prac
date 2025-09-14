const { z } = require('zod');

const signUpSchema = z.object({
    name: z
        .string({ required_error: 'Name is required' })
        .trim()
        .min(3, { message: "Name must be three character." })
        .max(255, { message: "Your name is not valid." }),
    email: z
        .string({ required_error: "Email is required." })
        .trim()
        .email({ message: "Invalid Email address." })
        .min(3, { message: "Email must be three character." })
        .max(255, { message: "Your email is not valid." }),
    mobile: z
        .string({ required_error: "Phone is required." })
        .trim()
        .min(10, { message: "Invalid phone number." })
        .max(10, { message: "Invalid phone number." }),
    password: z
        .string({ required_error: "Password is required." })
        .min(6, { message: "Password must be at least 6 character." })
        .max(15, { message: "Password can't be grater than 15 characters" })
});

const signInSchema = z.object({
    email: z
        .string({ required_error: "Email is required." })
        .trim()
        .email({ message: "Invalid Email address." })
        .min(3, { message: "Email must be three character." })
        .max(255, { message: "Your email is not valid." }),
    password: z
        .string({ required_error: "Password is required." })
        .min(6, { message: "Password must be at least 6 character." })
        .max(15, { message: "Password can't be grater than 15 characters" })
})

module.exports = { signUpSchema, signInSchema };