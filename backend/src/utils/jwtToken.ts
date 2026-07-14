import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET

export const token = async (email:string, res:any) => {

    const user = await prisma?.user.findUnique({
        where:{
            email: email
        }
    })

    const loginToken =  jwt.sign({
                        id: user?.id,
                        email: user?.email,
                        name: user?.name
                        }, JWT_SECRET, { expiresIn: '7d' });

     res.cookie("LOGIN_TOKEN", loginToken, {
        maxAge: 86400000,
        httpOnly: true
    })


}
