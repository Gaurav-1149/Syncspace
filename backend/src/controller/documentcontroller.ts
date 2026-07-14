import { Request, Response } from "express";
import {prisma} from "../lib/prisma"


export const rootDocument = async(req:Request, res:Response) => {

    const workspaceId = req.params.id
    const {name} = req.body

    const document = await prisma.document.create({
        data: {
            title: name,
            workspaceId: workspaceId
        }
    })
    
    console.log(document);
    
    return res.status(201).json("message: document created successfully")

}

export const childDocument = async(req:Request, res:Response) => {

    const parentId = req.params.id
    const {name} = req.body

    const parentDocument = await prisma.document.findUnique({
        where: {
            id : parentId
        }
    })

    if (!parentDocument) {
        return res.status(401).json("message: Parent document does not exist")

    }
    
    const document = await prisma.document.create({
        data: {
            title: name,
            parentId,
            workspaceId: parentDocument.workspaceId
        }
    })
    
    console.log(document);
    
    return res.status(201).json("message: document created successfully")

}

export const allDocuments = async(req:Request, res:Response) => {

    const workspaceId = req.params.id

    const documents = await prisma.document.findMany({
        where: {
            workspaceId,
            deletedAt: null
        }, 
        include: {
            children: {
                include: {
                    children: true
                }
            }
        }
    })

    console.log(documents);
    return res.status(201).json(documents)


}

export const allDocumentsReq = async(req:Request, res:Response) => {

    const workspaceId = req.body.workspace
    console.log("rkspace id-", {workspaceId});
    

    const documents = await prisma.document.findMany({
        where: {
            workspaceId: {in: workspaceId} ,
            deletedAt: null
        }, 
        include: {
            children: {
                include: {
                    children: true
                }
            }
        }
    })

    // console.log(documents);
    return res.status(201).json(documents)


}

export const singleDocument = async(req:Request, res:Response) => {
    console.log("in single document");
    
    const documentId = req.params.documentId
    console.log(documentId);
    

    const document = await prisma.document.findUnique({
        where: {
            id: documentId
        }
    })

    console.log(document);
    return res.status(201).json(document)

}

export const updateDocument = async(req:Request, res:Response) => {

    console.log("in document update");
    
    const {title, content} = req.body
    const id = req.params.id
    console.log("content", content);
    console.log("id",id);
    

    const newDocument = await prisma.document.update({
        where: {
            id
        },
        data: {
            ...(title !== undefined && {title}),
            ...(content !== undefined && {content})
        }
    })

    console.log(newDocument);
    return res.status(201).json(newDocument)

}

export const deleteDocument = async(req:Request, res:Response) => {

    const id = req.params.documentId
    

    const document = await prisma.document.update({ 
        where:{ id },
        data: {
            deletedAt: new Date()
        }
    })

    console.log(document);
    return res.status(201).json(document)

}
