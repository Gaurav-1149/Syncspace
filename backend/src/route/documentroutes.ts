import express from "express"
import { authentication } from "../middleware/authantication"
import { childDocument, deleteDocument, singleDocument, updateDocument } from "../controller/documentcontroller"

const Router = express.Router()

Router.post("/:id/children", authentication, childDocument)
Router.get("/:id/", authentication, singleDocument)
Router.patch("/:id/", authentication, updateDocument)
Router.delete("/:id/", authentication, deleteDocument)

export default Router
    