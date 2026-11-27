// 1. Package import packages
import express from "express";
import http from "http";
import { Server } from "socket.io";

// 2. Create Instaces and Make Server
const app = express();
const server = http.createServer(app);
const io = new Server(server);

// 3. Server static files
app.use(express.static("public"));

// 5.Create Connection
io.on("connection", (socket) => {
  console.log("New User Connected");

  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected");
  });
});

// 6. Run Server
server.listen(3000, () => console.log("Server is running on port 3000"));
