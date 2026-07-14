import express from "express";
import { authentication } from "../middleware/authantication";
import { deleteDocument, singleDocument, updateDocument } from "../controller/documentcontroller";
import { checkWorkspaceRole } from "../middleware/checkWorkspaceRole";



let Router = express.Router()

Router.get('/:workspaceId/documents/:documentId', authentication, singleDocument)
Router.delete('/:workspaceId/documents/:documentId/delete', authentication, checkWorkspaceRole("EDITOR"), deleteDocument)
Router.patch('/:workspaceId/documents/:id/rename', authentication, checkWorkspaceRole("EDITOR"), updateDocument)


export default Router