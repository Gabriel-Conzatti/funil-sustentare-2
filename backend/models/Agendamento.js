// backend/models/Agendamento.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./Usuario');

const Agendamento = sequelize.define('Agendamento', {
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
  placa: DataTypes.STRING(20),
  modelo: DataTypes.STRING(100),
  origem: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  produto: {
    type: DataTypes.STRING(100),
    defaultValue: 'Automóvel'
  },
  seguradora: DataTypes.STRING(100),
  vencimento: {
    type: DataTypes.DATE,
    allowNull: false,
    validate: {
      isDate: { msg: 'Vencimento deve ser uma data válida' }
    }
  },
  janelaInicio: {
    type: DataTypes.DATE,
    field: 'janela_inicio'
  },
  janelaFim: {
    type: DataTypes.DATE,
    field: 'janela_fim'
  },
  status: {
    type: DataTypes.ENUM('Pronto', 'Contato', 'Negociação', 'Ganho', 'Perdido', 'Reagendado'),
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
  }
}, {
  tableName: 'agendamentos',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['usuario_id'] },
    { fields: ['status'] },
    { fields: ['vencimento'] },
    { fields: ['origem'] },
    { fields: ['janela_inicio', 'janela_fim'] }
  ]
});

Agendamento.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'vendedor' });

module.exports = Agendamento;
