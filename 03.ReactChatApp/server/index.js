import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import cors from "cors";

// Configuration
const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

//socket.io stuff
io.on("connection", (socket) => {
  console.log("New Client Connected");

  socket.on("message", (message) => {
    console.log("Message Received: ", message);
    io.emit("message", message); //broadcast the message to all clients
  });

  socket.on("disconnect", () => {
    console.log("Client Disconnected");
  });
});

// middleware
app.use(cors());
const PORT = 5000;
server.listen(PORT, () => console.log(`Server is listening on port: ${PORT}`));
