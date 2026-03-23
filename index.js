import express from "express";
import {createServer} from 'node:http';
import { fileURLToPath } from "node:url";
import {dirname, join} from "node:path";

const app = express();
const server = createServer(app);

const _dirname = dirname(fileURLToPath(import.meta.url));
app.get("/", (req, res) => {
    res.sendfile(join(_dirname, "index.html"));
});



server.listen(3000, () => {
    console.log("Server is running on port 3000");
});