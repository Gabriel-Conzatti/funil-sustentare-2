// backend/middleware/validation.js
const { validationResult, body, query, param } = require('express-validator');

/**
 * Middleware para retornar erros de validação
 */
const retornarErrosValidacao = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      erro: 'Erro de validação',
      campos: errors.array().map(e => ({
        campo: e.param,
        mensagem: e.msg,
        valor: e.value
      }))
    });
  }
  next();
};

// ============================================================
// VALIDADORES REUTILIZÁVEIS
// ============================================================

const validarCriacaoUsuario = [
  body('nome')
    .trim()
    .notEmpty().withMessage('Nome é obrigatório')
    .isLength({ min: 2, max: 255 }).withMessage('Nome deve ter entre 2 e 255 caracteres'),
  body('email')
    .trim()
    .isEmail().withMessage('Email deve ser válido')
    .toLowerCase(),
  body('senha')
    .isLength({ min: 8 }).withMessage('Senha deve ter no mínimo 8 caracteres')
    .matches(/[A-Z]/).withMessage('Senha deve conter pelo menos uma letra maiúscula')
    .matches(/[0-9]/).withMessage('Senha deve conter pelo menos um número')
    .matches(/[!@#$%^&*]/).withMessage('Senha deve conter pelo menos um caractere especial (!@#$%^&*)'),
  body('role')
    .isIn(['admin', 'vendedor']).withMessage('Role deve ser admin ou vendedor'),
  retornarErrosValidacao
];

const validarLoginUsuario = [
  body('email')
    .trim()
    .isEmail().withMessage('Email deve ser válido')
    .toLowerCase(),
  body('senha')
    .notEmpty().withMessage('Senha é obrigatória'),
  retornarErrosValidacao
];

const validarCriacaoAgendamento = [
  body('nome')
    .trim()
    .notEmpty().withMessage('Nome é obrigatório'),
  body('vencimento')
    .isISO8601().withMessage('Data de vencimento deve ser uma data válida'),
  body('origem')
    .trim()
    .notEmpty().withMessage('Origem é obrigatória'),
  body('produto')
    .trim()
    .notEmpty().withMessage('Produto é obrigatório'),
  retornarErrosValidacao
];

const validarCriacaoProspeccao = [
  body('nome')
    .trim()
    .notEmpty().withMessage('Nome é obrigatório'),
  body('grupo')
    .trim()
    .notEmpty().withMessage('Grupo é obrigatório'),
  body('produto')
    .trim()
    .notEmpty().withMessage('Produto é obrigatório'),
  retornarErrosValidacao
];

const validarAtualizacaoLead = [
  body('status')
    .isIn(['Pronto', 'Contato', 'Negociação', 'Ganho', 'Perdido', 'Reagendado'])
    .withMessage('Status inválido'),
  body('subEtapa')
    .optional()
    .isIn(['Contato', 'Necessidade', 'Orçamento'])
    .withMessage('Sub-etapa inválida'),
  retornarErrosValidacao
];

const validarEmail = [
  param('email')
    .isEmail().withMessage('Email deve ser válido'),
  retornarErrosValidacao
];

const validarPaginacao = [
  query('pagina')
    .optional()
    .isInt({ min: 1 }).withMessage('Página deve ser um número >= 1'),
  query('limite')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limite deve estar entre 1 e 100'),
  retornarErrosValidacao
];

module.exports = {
  retornarErrosValidacao,
  validarCriacaoUsuario,
  validarLoginUsuario,
  validarCriacaoAgendamento,
  validarCriacaoProspeccao,
  validarAtualizacaoLead,
  validarEmail,
  validarPaginacao
};
