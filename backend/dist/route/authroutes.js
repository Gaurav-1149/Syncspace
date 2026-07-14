"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authcontroller_1 = require("../controller/authcontroller");
let Router = express_1.default.Router();
Router.post('/signup', authcontroller_1.signup);
exports.default = Router;
//# sourceMappingURL=authroutes.js.map