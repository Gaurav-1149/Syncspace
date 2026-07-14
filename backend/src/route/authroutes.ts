import express from "express";
import { authCheck, login, logout, signup } from "../controller/authcontroller";


let Router = express.Router()

Router.post('/signup', signup);
Router.post('/login', login);
Router.get('/logout', logout);
Router.get('/checkAuth', authCheck);


export default Router