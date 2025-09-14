const express = require('express');
const authControllers = require('../controllers/auth.controllers');
const validate = require('../middlewares/validate.midwr');
const { signUpSchema, signInSchema } = require('../validator/auth.valid');

const authRoutes = express.Router();

authRoutes.get('/', authControllers.users);
authRoutes.post('/signup', validate(signUpSchema), authControllers.userSignUp);
authRoutes.post('/signin', validate(signInSchema), authControllers.userSignIn);

module.exports = authRoutes;