"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authroutes_1 = __importDefault(require("./route/authroutes"));
const body_parser_1 = __importDefault(require("body-parser"));
const app = (0, express_1.default)();
const port = 3000;
app.use(body_parser_1.default.json());
app.use('/auth', authroutes_1.default);
app.get("/", (res, req) => {
    console.log("hello world!!");
});
app.get("/test", (res, req) => {
    console.log("on test page");
});
app.listen(port, () => {
    console.log(`listening to port: ${port}`);
});
//# sourceMappingURL=index.js.map