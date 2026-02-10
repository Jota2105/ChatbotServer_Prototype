const router = require("express").Router();
const chatController = require("../controllers/chat.controller");

// Ruta para chatear
router.post("/message", chatController.interactuar);

// Ruta para ver lo que el sistema está "aprendiendo" (logs guardados)
router.get("/training-logs", chatController.verLogs);

module.exports = router;