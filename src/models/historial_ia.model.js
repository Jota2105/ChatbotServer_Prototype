const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const HistorialIA = sequelize.define('HistorialIA', {
  id_log: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true,
  },
  session_uuid: {
    type: DataTypes.UUID,
    allowNull: false,
    defaultValue: DataTypes.UUIDV4
  },
  input_usuario: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  output_ia: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  tokens_usados: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  modelo_ia: {
    type: DataTypes.STRING(50),
    defaultValue: 'gpt-3.5-turbo'
  },
  fecha_registro: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'historial_ia_entrenamiento',
  timestamps: true, // Crea createdAt y updatedAt automáticamente
  modelName: 'HistorialIAEntrenamiento',
  schema: 'fcc_historiaclinica_p1'
});

module.exports = HistorialIA;