import express from "express";
import authroute from "./route/authroutes";
import workspaceroute from "./route/workspaceroutes";
import documentroute from "./route/documentroutes";
import workspacesdocumentsroute from "./route/workspacesDocumentsroutes";
import cookieParser from "cookie-parser";
import cors from "cors";
import http from "http";
import { WebSocketServer } from "ws";
import { initWSConnection } from "./yjs/setupWSConnection";

const app = express();
const port = process.env.PORT || 1234;

// middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// create server
const server = http.createServer(app);

// websocket
const wss = new WebSocketServer({ server });

wss.on("connection", (ws, req) => {
    console.log("WS client connected");
    initWSConnection(ws, req);
});

// routes
app.use('/auth', authroute);
app.use('/workspace', workspaceroute);
app.use('/document', documentroute);

app.use('/workspaces', workspacesdocumentsroute);

app.get("/", (req, res) => {
    res.send("hello world");
});

app.get("/test", (req, res)=> {
    res.send("test ok");
});

// start server
server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});