// backend/routes/leads.js
const express = require('express');
const { autenticar, verificarVendedor } = require('../middleware/auth');
const {
  validarPaginacao,
  validarCriacaoAgendamento,
  validarCriacaoProspeccao,
  validarAtualizacaoLead
} = require('../middleware/validation');
const leadsController = require('../controllers/leadsController');

const router = express.Router();

// Middleware de autenticação para todas as rotas
router.use(autenticar, verificarVendedor);

// ============================================================
// AGENDAMENTOS
// ============================================================

/**
 * GET /api/leads/agendamentos
 * Listar agendamentos (com paginação e filtros)
 */
router.get('/agendamentos', validarPaginacao, leadsController.listarAgendamentos);

/**
 * POST /api/leads/agendamentos
 * Criar novo agendamento
 */
router.post('/agendamentos', validarCriacaoAgendamento, leadsController.criarAgendamento);

/**
 * GET /api/leads/agendamentos/:id
 * Obter detalhes de um agendamento
 */
router.get('/agendamentos/:id', leadsController.obterAgendamento);

/**
 * PUT /api/leads/agendamentos/:id
 * Atualizar agendamento
 */
router.put('/agendamentos/:id', validarAtualizacaoLead, leadsController.atualizarAgendamento);

/**
 * DELETE /api/leads/agendamentos/:id
 * Deletar agendamento
 */
router.delete('/agendamentos/:id', leadsController.deletarAgendamento);

// ============================================================
// PROSPECÇÕES
// ============================================================

/**
 * GET /api/leads/prospeccoes
 * Listar prospecções
 */
router.get('/prospeccoes', validarPaginacao, leadsController.listarProspeccoes);

/**
 * POST /api/leads/prospeccoes
 * Criar nova prospecção
 */
router.post('/prospeccoes', validarCriacaoProspeccao, leadsController.criarProspeccao);

/**
 * GET /api/leads/prospeccoes/:id
 * Obter detalhes de uma prospecção
 */
router.get('/prospeccoes/:id', leadsController.obterProspeccao);

/**
 * PUT /api/leads/prospeccoes/:id
 * Atualizar prospecção
 */
router.put('/prospeccoes/:id', validarAtualizacaoLead, leadsController.atualizarProspeccao);

/**
 * DELETE /api/leads/prospeccoes/:id
 * Deletar prospecção
 */
router.delete('/prospeccoes/:id', leadsController.deletarProspeccao);

module.exports = router;
