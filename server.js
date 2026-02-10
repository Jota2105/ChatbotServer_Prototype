const app = require("./app");
const sequelize = require("./src/config/database"); // Importar conexión
const PORT = process.env.PORT || 4000;

async function main() {
  try {
    // Sincronizar Base de Datos (Crea tablas si no existen)
    // En producción usar migraciones, pero para prototipo esto es ideal
    await sequelize.sync({ force: false }); 
    console.log('Base de datos sincronizada y conectada.');

    app.listen(PORT, () => {
      console.log(`Prototipo Chatbot corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo conectar a la base de datos:', error);
  }
}

main();
