const express = require("express");
const cors = require("cors");
const healthRoutes = require("./src/routes/health.routes");
// Importar rutas del chat
const chatRoutes = require("./src/routes/chat.routes"); 

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/health", healthRoutes);
// Usar rutas del chat
app.use("/api/chat", chatRoutes);

module.exports = app;