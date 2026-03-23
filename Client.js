import io from "socket.io-client";

const socket = io ("http://localhost:3000");

socket.on("hello", (msg) => {
    console.log(msg);
});

socket.emit("howdy", "partner");