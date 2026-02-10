const OpenAI = require("openai");
const HistorialIA = require("../models/historial_ia.model");
const { v4: uuidv4 } = require('uuid'); // Asegúrate de instalar: npm i uuid
require("dotenv").config();

class ChatbotService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    this.systemContext = `
      Eres un asistente virtual de la 'Fundación Con Cristo'.
      Responde de manera empática y profesional sobre historias clínicas y terapias.
    `;
  }

  async procesarMensaje(mensajeUsuario, sessionId = null) {
    try {
      // Si no hay sesión, creamos una nueva para agrupar la charla
      const currentSession = sessionId || uuidv4();

      // 1. Llamar a OpenAI
      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: this.systemContext },
          { role: "user", content: mensajeUsuario },
        ],
        temperature: 0.7,
      });

      const respuestaIA = completion.choices[0].message.content;
      const tokens = completion.usage.total_tokens;

      // 2. GUARDAR EN BASE DE DATOS (Persistencia Real)
      // Este paso cumple el requerimiento de "almacenar para entrenamiento"
      const log = await HistorialIA.create({
        session_uuid: currentSession,
        input_usuario: mensajeUsuario,
        output_ia: respuestaIA,
        tokens_usados: tokens,
        modelo_ia: "gpt-3.5-turbo"
      });

      console.log(`[AUDITORÍA] Interacción guardada ID: ${log.id_log}`);

      return {
        respuesta: respuestaIA,
        sessionId: currentSession,
        logId: log.id_log
      };

    } catch (error) {
      console.error("Error en Chatbot Service:", error);
      throw new Error("Error procesando la solicitud de IA");
    }
  }

  // Método para obtener historial real de la BD
  async obtenerHistorial() {
    return await HistorialIA.findAll({
      order: [['createdAt', 'DESC']],
      limit: 50
    });
  }
}

module.exports = new ChatbotService();