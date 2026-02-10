const { Sequelize } = require('sequelize');
require('dotenv').config();

// Configura aquí tus credenciales o usa variables de entorno
const sequelize = new Sequelize(
  process.env.DB_NAME || 'base_fcc_v1',
  process.env.DB_USER || 'fundacionconcristo',
  process.env.DB_PASS || 'Fundacioncc.2023',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres', // o 'mysql', 'sqlite'
    logging: false, // Para no llenar la consola de SQL
  }
);

module.exports = sequelize;