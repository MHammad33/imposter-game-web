import express from "express";
import dotenv from "dotenv";
import http from "node:http";

// Load environment variables from .env file
dotenv.config();

// Create the Express application.
const app = express();

// Health check endpoint
// This lets us quickly verify that the server is alive.
app.get("/health", (req, res) => {
  res.status(200).send("Server is healthy");
});

// Start the server
const server = http.createServer(app);
const PORT = process.env.PORT || 3001;

// Start listening for incoming connections.
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

