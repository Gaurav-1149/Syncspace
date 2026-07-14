import express from "express";
import { authentication } from "../middleware/authantication";
import { allMembers, allWorkspace, deleteWorkspace, getMember, getWorkspace, invite, newWorkspace, roleChange } from "../controller/workspacecontroller";
import { allDocuments, allDocumentsReq, childDocument, rootDocument } from "../controller/documentcontroller";
import { checkWorkspaceRole } from "../middleware/checkWorkspaceRole";

let Router = express.Router()

Router.post("/", authentication, newWorkspace)
Router.get("/", authentication, allWorkspace)
Router.post("/delete", authentication, deleteWorkspace)
Router.post("/:id/invite", authentication, invite)
Router.get("/:id", authentication, getWorkspace)
Router.post("/:id/document", authentication, rootDocument)
Router.get("/:id/documents", authentication, allDocuments)
Router.post("/documents", authentication, allDocumentsReq)
Router.post("/member", authentication, getMember)
Router.post("/allMembers", authentication, allMembers)
Router.patch("/:workspaceId/roleChange", authentication,checkWorkspaceRole("OWNER"), roleChange)


export default Router