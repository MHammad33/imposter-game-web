import express from "express";
import dotenv from "dotenv";
import http from "node:http";
import { Server } from "socket.io";

// Load environment variables from .env file
dotenv.config();

// Create the Express application.
const app = express();

// Health check endpoint
// This lets us quickly verify that the server is alive.
app.get("/health", (req, res) => {
	res.status(200).send("Server is healthy");
});

// Create the underlying Node.js HTTP server using Express.
const server = http.createServer(app);

// Attach Socket.IO to the HTTP server.
const io = new Server(server, {
	// Allow our Next.js frontend to connect to this server.
	cors: {
		origin: process.env.FRONTEND_URL || "http://localhost:3000",
	},
});

const PORT = process.env.PORT || 3001;

// Run this whenever a browser establishes a Socket.IO connection.
io.on("connection", (socket) => {
	console.log(`Player connected: ${socket.id}`);
});

// Start listening for incoming connections.
server.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
