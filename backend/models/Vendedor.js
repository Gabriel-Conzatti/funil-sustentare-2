// backend/models/Vendedor.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./Usuario');

const Vendedor = sequelize.define('Vendedor', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  usuarioId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
    field: 'usuario_id',
    references: {
      model: Usuario,
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  metaModelo: {
    type: DataTypes.ENUM('premio', 'vendas'),
    defaultValue: 'premio',
    field: 'meta_modelo'
  },
  // Modelo Prêmio
  metaPremio1: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'meta_premio_1'
  },
  bonusPremio1: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'bonus_premio_1'
  },
  metaPremio2: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'meta_premio_2'
  },
  bonusPremio2: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'bonus_premio_2'
  },
  metaPremio3: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'meta_premio_3'
  },
  bonusPct: {
    type: DataTypes.DECIMAL(5, 2),
    field: 'bonus_pct'
  },
  premioNoMes: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    field: 'premio_no_mes'
  },
  // Modelo Vendas
  metaFaixas: {
    type: DataTypes.JSON,
    field: 'meta_faixas'
  },
  vendasNoMes: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'vendas_no_mes'
  },
  // Rotina
  rotinaContatosMeta: {
    type: DataTypes.INTEGER,
    defaultValue: 8,
    field: 'rotina_contatos_meta'
  },
  rotinaJanelaMeta: {
    type: DataTypes.INTEGER,
    defaultValue: 3,
    field: 'rotina_janela_meta'
  }
}, {
  tableName: 'vendedores',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['usuario_id'] }
  ]
});

// Associações
Vendedor.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

module.exports = Vendedor;
