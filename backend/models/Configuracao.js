// backend/models/Configuracao.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Configuracao = sequelize.define('Configuracao', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  chave: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  valor: {
    type: DataTypes.JSON
  }
}, {
  tableName: 'configuracoes',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['chave'] }
  ]
});

module.exports = Configuracao;
