// backend/models/Usuario.js
const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Nome é obrigatório' },
      len: { args: [2, 255], msg: 'Nome deve ter entre 2 e 255 caracteres' }
    }
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
    lowercase: true,
    validate: {
      isEmail: { msg: 'Email inválido' }
    }
  },
  senhaHash: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'senha_hash'
  },
  role: {
    type: DataTypes.ENUM('admin', 'vendedor'),
    defaultValue: 'vendedor',
    validate: {
      isIn: { args: [['admin', 'vendedor']], msg: 'Role deve ser admin ou vendedor' }
    }
  },
  status: {
    type: DataTypes.ENUM('ativo', 'inativo', 'bloqueado'),
    defaultValue: 'ativo',
    validate: {
      isIn: { args: [['ativo', 'inativo', 'bloqueado']], msg: 'Status inválido' }
    }
  },
  cor: {
    type: DataTypes.STRING(7),
    defaultValue: '#6c93f0',
    validate: {
      is: { args: /^#[0-9a-f]{6}$/i, msg: 'Cor deve ser um hexadecimal válido' }
    }
  },
  ultimoAcesso: {
    type: DataTypes.DATE,
    field: 'ultimo_acesso'
  }
}, {
  tableName: 'usuarios',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['email'] },
    { fields: ['role'] },
    { fields: ['status'] }
  ]
});

// Hooks - Hash password antes de criar/atualizar
Usuario.beforeCreate(async (usuario) => {
  if (usuario.senhaHash) {
    const salt = await bcrypt.genSalt(10);
    usuario.senhaHash = await bcrypt.hash(usuario.senhaHash, salt);
  }
});

Usuario.beforeUpdate(async (usuario) => {
  if (usuario.changed('senhaHash')) {
    const salt = await bcrypt.genSalt(10);
    usuario.senhaHash = await bcrypt.hash(usuario.senhaHash, salt);
  }
});

// Métodos de instância
Usuario.prototype.validarSenha = async function(senhaPlano) {
  return await bcrypt.compare(senhaPlano, this.senhaHash);
};

Usuario.prototype.toJSON = function() {
  const values = { ...this.get() };
  delete values.senhaHash;
  return values;
};

module.exports = Usuario;
