const chatService = require("../services/chatbot.service");

const interactuar = async (req, res) => {
  try {
    const { mensaje, sessionId } = req.body; // Recibimos sessionId opcional

    if (!mensaje) {
      return res.status(400).json({ status: "error", message: "Mensaje vacío" });
    }

    const resultado = await chatService.procesarMensaje(mensaje, sessionId);

    res.json({
      status: "success",
      data: resultado.respuesta,
      sessionId: resultado.sessionId, // Devolvemos la sesión al cliente
      audit: {
        logId: resultado.logId,
        saved: true 
      }
    });

  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

const verLogs = async (req, res) => {
    try {
        const logs = await chatService.obtenerHistorial();
        res.json({ status: "success", count: logs.length, data: logs });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { interactuar, verLogs }; 
