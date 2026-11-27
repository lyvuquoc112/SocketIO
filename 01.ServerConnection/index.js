// 1. Packages
import express from "express";
import http from "http";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Server } from "socket.io";

// 2. Instances
const app = express();
const server = http.createServer(app);
const io = new Server(server);

// 3. Serving HTML File
const __dirname = dirname(fileURLToPath(import.meta.url));
app.get("/", (req, res) => res.sendFile(join(__dirname, "index.html")));
// 4. Define a connection event handler
io.on("connect", (client) => {
  console.log("User Connected to the server");

  // Emit  a 'message' event to the client
  client.emit("message", "Welcome to the server!");

  // Disconnect event handler
  client.on("disconnect", () => {
    console.log("User Disconnected from the server");
  });
});
// 5. Start the server
const PORT = 3000;
server.listen(PORT, () =>
  console.log(`Server is running on http://localhost:${PORT}`),
);
