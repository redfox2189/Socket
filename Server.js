import {Server} from "socket.io"

const io = new Server(3000)

io.on ("connection", (socket) => {
    console.log("a user connected");

    socket.emit("hello", "world");

    socket.on ("howdy", (msg) => {
        console.log(msg)
    });

    socket.on("disconnect", () => {
        console.log("a user disconnected")
    });
});