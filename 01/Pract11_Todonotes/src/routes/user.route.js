import express from "express";
import userController from "../controllers/user.controller.js"

const userRoutes = express.Router();

userRoutes.post('/signup', userController.userSignUp);

export { userRoutes };