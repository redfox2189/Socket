import express from "express";
import {createServer} from 'node:http';
import { fileURLToPath } from "node:url";
import {dirname, join} from "node:path";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);
const io = new Server(server);

const _dirname = dirname(fileURLToPath(import.meta.url));

app.get("/", (req, res) => {
    res.sendFile(join(_dirname, "index.html"));
});

app.get("/index.js", (req, res) => {
    res.sendFile(join(_dirname, "index.js"));
});

io.on("connection", (socket) => {
    console.log("A user connected");

    socket.on("howdy", (msg) => {
        io.emit("hello", msg);
    });
});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});