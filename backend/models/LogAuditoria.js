// backend/models/LogAuditoria.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./Usuario');

const LogAuditoria = sequelize.define('LogAuditoria', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  usuarioId: {
    type: DataTypes.INTEGER,
    field: 'usuario_id',
    references: {
      model: Usuario,
      key: 'id'
    },
    onDelete: 'SET NULL'
  },
  acao: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  tabela: DataTypes.STRING(100),
  registroId: {
    type: DataTypes.INTEGER,
    field: 'registro_id'
  },
  valoresAntigos: {
    type: DataTypes.JSON,
    field: 'valores_antigos'
  },
  valoresNovos: {
    type: DataTypes.JSON,
    field: 'valores_novos'
  },
  ipAddress: {
    type: DataTypes.STRING(45),
    field: 'ip_address'
  },
  userAgent: {
    type: DataTypes.TEXT,
    field: 'user_agent'
  }
}, {
  tableName: 'logs_auditoria',
  timestamps: true,
  underscored: true,
  createdAt: 'criado_em',
  updatedAt: false,
  indexes: [
    { fields: ['usuario_id'] },
    { fields: ['acao'] },
    { fields: ['criado_em'] }
  ]
});

LogAuditoria.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

module.exports = LogAuditoria;
