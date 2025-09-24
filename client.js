// client.js
const { io } = require("socket.io-client");


const socket = io("http://localhost:3000");


socket.on("connect", () => {
 console.log("Connected to server:", socket.id);
});


socket.on("chat", (data) => {
 console.log("New message:", data.message);
});


socket.on("disconnect", () => {
 console.log("Disconnected from server");
});
