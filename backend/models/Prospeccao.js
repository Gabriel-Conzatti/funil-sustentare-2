// backend/models/Prospeccao.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./Usuario');

const Prospeccao = sequelize.define('Prospeccao', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  usuarioId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'usuario_id',
    references: {
      model: Usuario,
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  nome: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Nome do lead é obrigatório' }
    }
  },
  telefone: DataTypes.STRING(20),
  cidade: DataTypes.STRING(100),
  grupo: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  produto: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  seguradora: DataTypes.STRING(100),
  status: {
    type: DataTypes.ENUM('Pronto', 'Contato', 'Negociação', 'Ganho', 'Perdido'),
    defaultValue: 'Pronto'
  },
  subEtapa: {
    type: DataTypes.ENUM('Contato', 'Necessidade', 'Orçamento'),
    field: 'sub_etapa'
  },
  observacoes: DataTypes.TEXT,
  ultimoContato: {
    type: DataTypes.DATE,
    field: 'ultimo_contato'
  },
  cpf: DataTypes.STRING(14),
  email: DataTypes.STRING(255),
  affinity: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  reengajado: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  indicadoPor: {
    type: DataTypes.STRING(255),
    field: 'indicado_por'
  }
}, {
  tableName: 'prospeccoes',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['usuario_id'] },
    { fields: ['status'] },
    { fields: ['grupo'] },
    { fields: ['produto'] }
  ]
});

Prospeccao.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'vendedor' });

module.exports = Prospeccao;
