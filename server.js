// server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");


const app = express();
const server = http.createServer(app);
const io = new Server(server);


app.use(express.json());


// Store connected clients
let clients = [];


// When a client connects to socket
io.on("connection", (socket) => {
 console.log("A client connected:", socket.id);
 clients.push(socket);


 socket.on("disconnect", () => {
   console.log("A client disconnected:", socket.id);
   clients = clients.filter((s) => s.id !== socket.id);
 });
});


// Endpoint 1: Send a message
app.post("/send", (req, res) => {
 const { message } = req.body;
 console.log("Received message:", message);


 // Broadcast to all connected sockets
 io.emit("chat", { message });


 res.json({ status: "Message sent", message });
});


// Endpoint 2: Health check
app.get("/status", (req, res) => {
 res.json({ onlineClients: clients.length });
});


const PORT = 3000;
server.listen(PORT, () => {
 console.log(`🚀 Server running on http://localhost:${PORT}`);
});


