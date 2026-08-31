// backend/routes/auth.js
const express = require('express');
const { autenticar } = require('../middleware/auth');
const { validarLoginUsuario } = require('../middleware/validation');
const authController = require('../controllers/authController');

const router = express.Router();

/**
 * POST /api/auth/login
 * Login de usuário
 */
router.post('/login', validarLoginUsuario, authController.login);

/**
 * POST /api/auth/logout
 * Logout (requer autenticação)
 */
router.post('/logout', autenticar, authController.logout);

/**
 * GET /api/auth/perfil
 * Obter dados do usuário autenticado
 */
router.get('/perfil', autenticar, authController.obterPerfil);

/**
 * POST /api/auth/alterar-senha
 * Alterar senha do usuário autenticado
 */
router.post('/alterar-senha', autenticar, authController.alterarSenha);

module.exports = router;
