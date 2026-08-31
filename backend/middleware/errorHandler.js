// backend/middleware/errorHandler.js
const { LogAuditoria } = require('../models');

/**
 * Middleware de tratamento de erros global
 */
const tratarErro = (err, req, res, next) => {
  console.error('❌ Erro:', err);

  // Log de erro em auditoria (se usuário autenticado)
  if (req.usuarioId) {
    LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'ERRO',
      tabela: 'SISTEMA',
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresNovos: {
        mensagem: err.message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
      }
    }).catch(e => console.error('Erro ao registrar log:', e));
  }

  // Erros de validação Sequelize
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      erro: 'Erro de validação',
      detalhes: err.errors.map(e => ({
        campo: e.path,
        mensagem: e.message
      }))
    });
  }

  // Erro de duplicação (unique constraint)
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      erro: 'Registro duplicado',
      campo: err.errors[0]?.path,
      mensagem: `${err.errors[0]?.path} já existe no sistema`
    });
  }

  // Erro de chave estrangeira
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      erro: 'Referência inválida',
      mensagem: 'Um ou mais relacionamentos são inválidos'
    });
  }

  // Erros HTTP personalizados
  if (err.statusCode) {
    return res.status(err.statusCode).json({
      erro: err.message,
      codigo: err.codigo || 'ERROR'
    });
  }

  // Erro genérico
  return res.status(500).json({
    erro: 'Erro interno do servidor',
    codigo: 'INTERNAL_ERROR',
    detalhes: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
};

/**
 * Classe customizada para erros HTTP
 */
class ErroHTTP extends Error {
  constructor(mensagem, statusCode = 500, codigo = 'ERROR') {
    super(mensagem);
    this.statusCode = statusCode;
    this.codigo = codigo;
    this.name = 'ErroHTTP';
  }
}

module.exports = {
  tratarErro,
  ErroHTTP
};
