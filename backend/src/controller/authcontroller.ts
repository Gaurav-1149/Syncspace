import { Request, Response } from "express"
import {prisma} from "../lib/prisma"
import bcrypt from "bcryptjs";
import { token } from "../utils/jwtToken";
import jwt from "jsonwebtoken"

let JWT_SECRET = process.env.JWT_SECRET


const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const signup = async(req:Request, res:Response) => {

    try {const {name, email, password, password_repeat} = req.body

        if(!name || !email || !password || !password_repeat){
            return res.status(401).json("message: Fill every field!");
        }

        const userExist = await prisma.user.findUnique({
            where: {
                email : email
            }
        })

        if(userExist){
            return res.status(401).json("message: account already exist");
        }

        const strongPassword = strongPasswordRegex.test(password)

        if(!strongPassword){
            return res.status(401).json("message: Enter a Strong password");
        }    

        if(password != password_repeat){
            return res.status(401).json("message: Password does not match");
        }

        const hashedPassword = bcrypt.hashSync(password, 10);


        const user = await prisma.user.create({
            data: {
                name : name,
                email : email,
                password : hashedPassword,
            }
        })
        if(user){
            token(email, res)
            console.log(user);
            return res.status(201).json("message: account created successfully");
            
        }

    }   catch(error){
            console.log(error);
            return res.status(301).json("message: an error occured in server")
        }
    }

export const login = async(req:Request, res:Response) => {
console.log("LOGIN HIT", req.body)
    try{
        const {email, password} = req.body;
        console.log("step 1 - extracted fields")


        if(!email || !password){
            return res.status(401).json("message: enter all fields")
        }

        const user = await prisma.user.findUnique({
            where: {
                email: email
            }
        })
        console.log("step 2 - user found:", user)

        
        if(!user){
            return res.status(401).json({message: "User does not exist"})
        }
        if(bcrypt.compareSync(password, user.password)){
            await token(email, res);
            console.log("password matched");
            return res.status(201).json({message: "Logged in successfully", user})

            
        }else{
            console.log("wrong password");
            return res.status(401).json("message: Wrong password")

        }
    }catch(error){
        console.log(error);
        return res.status(301).json("message: an error occured in server")
    }

}


export const authCheck = (req:Request, res:Response) => {

    const token = req.cookies.LOGIN_TOKEN

    if(!token){

    }

    try {
        var decoded = jwt.verify(token, JWT_SECRET);

        if (decoded) {
            console.log("valid token found");
            console.log(decoded);
            
            res.send(decoded)
        }

    } catch (error) {

    }

}

export const logout = (req:Request, res:Response) => {

    res.clearCookie('LOGIN_TOKEN', {
        httpOnly:true
    })

    res.json({message: "Logged out"});

}
