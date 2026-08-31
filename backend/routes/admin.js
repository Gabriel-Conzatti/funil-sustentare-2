// backend/routes/admin.js
const express = require('express');
const { autenticar, verificarAdmin } = require('../middleware/auth');
const { validarCriacaoUsuario, validarPaginacao } = require('../middleware/validation');
const adminController = require('../controllers/adminController');

const router = express.Router();

// Middleware para proteger todas as rotas de admin
router.use(autenticar, verificarAdmin);

/**
 * GET /api/admin/usuarios
 * Listar todos os usuários (com paginação e filtros)
 */
router.get('/usuarios', validarPaginacao, adminController.listarUsuarios);

/**
 * POST /api/admin/usuarios
 * Criar novo usuário
 */
router.post('/usuarios', validarCriacaoUsuario, adminController.criarUsuario);

/**
 * GET /api/admin/usuarios/:id
 * Obter detalhes de um usuário
 */
router.get('/usuarios/:id', adminController.obterUsuario);

/**
 * PUT /api/admin/usuarios/:id
 * Atualizar usuário
 */
router.put('/usuarios/:id', adminController.atualizarUsuario);

/**
 * POST /api/admin/usuarios/:id/resetar-senha
 * Resetar senha de um usuário
 */
router.post('/usuarios/:id/resetar-senha', adminController.resetarSenha);

/**
 * DELETE /api/admin/usuarios/:id
 * Deletar usuário
 */
router.delete('/usuarios/:id', adminController.deletarUsuario);

/**
 * GET /api/admin/estatisticas
 * Obter estatísticas do sistema
 */
router.get('/estatisticas', adminController.obterEstatisticas);

module.exports = router;
