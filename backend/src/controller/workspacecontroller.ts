import { Request, Response } from "express";
import {prisma} from "../lib/prisma"
import { log } from "console";


export const newWorkspace = async (req:Request, res:Response) => {

    
    const { name } = req.body
    const user = req.user


    if(!user){
        return res.status(401).json("message: User does not exist")
    }

    const workspace = await prisma.workspace.create({
        data: {
            name: name,
            member: {
                create:{
                    userId:user.id,
                    role:"OWNER"
                }
            } 
        }
    })
    
    console.log("workspace created");
    
    return res.status(201).json("message: workspace is created")


}


export const allWorkspace = async(req:Request, res:Response) => {



    const workspaces = await prisma.workspace.findMany({
        where: {
            member: {
                some: {
                    userId: req.user.id
                }
            }
        }
    })


    return res.status(201).json({workspaces})

}

export const invite = async (req:Request, res:Response) => {

    const {email} = req.body
    const workspaceId = req.params.id

    const user = await prisma.user.findUnique({
        where: {
            email : email
        }
    })

    if(!user){
        console.log("user does not exist");
        return res.status(404).json({ message: "User not found" });
    }

    console.log("invite is send to user");

    const newMember = await prisma.workspaceMember.create({
        data: {
            userId : user.id,
            workspaceId: workspaceId
        }
    })
        
    console.log(newMember);
    return res.status(201).json({ message: "Member added", member: newMember });
} 

export const getWorkspace = async(req: Request, res: Response) => {

    const workspaceId = req.params.id
    
    const workspace = await prisma.workspace.findUnique({
        where: {
            id: workspaceId
        }
    })
    if(!workspace){
        return res.status(401).json({ message: "workspace not found"});
    }
    return res.status(201).json({ message: "workspace found", workspace});


}

export const getMember = async(req: Request, res: Response) => {

    const {workspaceId} = req.body
    const user = req.user
    console.log("workspaceId",workspaceId);
    console.log(user.id);
    
    
    const Member = await prisma.workspaceMember.findUnique({
        where: {
            userId_workspaceId: {
                workspaceId,
                userId: user.id
            }
        }
    })
    console.log(Member);
    
    if(!Member){
        return res.status(401).json({ message: "Member not found"});
    }
    return res.status(201).json({ message: "Member found", Member});


}

export const deleteWorkspace = async(req:Request, res:Response) => {

    const id = req.body.id
    console.log(id);
    
    

    const workspace = await prisma.workspace.delete({ 
        where:{ id }
    })

    console.log(workspace);
    return res.status(201).json(workspace)

}

export const allMembers = async(req: Request, res: Response) => {

    console.log("in all members");
    
    const {workspaceId} = req.body
    console.log("workspaceId",workspaceId);
    
    
    const Member = await prisma.workspaceMember.findMany({
        where: {
            workspaceId: {in :workspaceId},
        }, include: {
            user: true
        }
    })
   
    return res.status(201).json({ message: "Member found", Member});


}

export const roleChange = async(req:Request, res:Response) => {

    console.log("in role change");
    
    const workspaceId = req.params.id
    const {memberId, role} = req.body

    const newRole = await prisma.workspaceMember.update({
        where:{
            id : memberId
        }, data: {
            role
        }
    })

    return res.status(201).json({ message: "role updated", newRole});

}