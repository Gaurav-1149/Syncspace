import { NextFunction, Request, Response } from "express";
    import jwt from "jsonwebtoken"

    let JWT_SECRET = process.env.JWT_SECRET


    export const authentication = (req:Request, res:Response, next:NextFunction) => {

        const token = req.cookies.LOGIN_TOKEN

        if(!token){
            return res.status(404).json("message: No token found")
        }

        try {
            var decoded = jwt.verify(token, JWT_SECRET);

            if (decoded) {
                console.log("valid token found");
                req.user = decoded
                next();
            }

        } catch (error) {
            return res.status(401).json({message: "No valid Token found"})
        }

    }