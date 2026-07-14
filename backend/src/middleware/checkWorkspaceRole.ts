import { Role } from "@prisma/client"
import {prisma} from "../lib/prisma"
import { NextFunction, Request, Response } from "express"

const roleHierarchy: Record<Role, number> = {
    VIEWER: 0,
    EDITOR: 1,
    OWNER: 2
}


export function checkWorkspaceRole(minRole: Role){

    const roleCheck = async(req:Request, res:Response, next:NextFunction) => {

        const userId = req.user?.id;
        const {workspaceId} = req.params;
        

        if(!userId){
            return res.status(401).json({message: "UserId not found"})
        }

        if(!workspaceId){
            return res.status(401).json({message: "workspaceId not found"})
        }

        

        const user = await prisma.workspaceMember.findUnique({
            where: {
                userId_workspaceId: {
                workspaceId,
                userId
            }}
        })

        if(!user){
            return res.status(401).json({message: "User does not exist"})
        }

        if(roleHierarchy[user.role]< roleHierarchy[minRole]){
            return res.status(401).json({message: "User does not have Permission for this operation"})
        }
        
        req.workspaceRole = user.role
        next();

    }

    return roleCheck

}