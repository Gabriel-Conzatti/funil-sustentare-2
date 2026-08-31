// backend/models/index.js
const Usuario = require('./Usuario');
const Vendedor = require('./Vendedor');
const Agendamento = require('./Agendamento');
const Prospeccao = require('./Prospeccao');
const Configuracao = require('./Configuracao');
const LogAuditoria = require('./LogAuditoria');

// Definir associações
Vendedor.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });
Agendamento.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'vendedor' });
Prospeccao.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'vendedor' });
LogAuditoria.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

module.exports = {
  Usuario,
  Vendedor,
  Agendamento,
  Prospeccao,
  Configuracao,
  LogAuditoria
};
