// backend/controllers/authController.js
const jwt = require('jsonwebtoken');
const { Usuario, Vendedor, LogAuditoria } = require('../models');
const { ErroHTTP } = require('../middleware/errorHandler');

/**
 * Login de usuário (admin ou vendedor)
 */
const login = async (req, res) => {
  const { email, senha } = req.body;

  try {
    const usuario = await Usuario.findOne({ where: { email: email.toLowerCase() } });

    if (!usuario || !(await usuario.validarSenha(senha))) {
      // Log de tentativa de login falhada
      await LogAuditoria.create({
        acao: 'LOGIN_FALHOU',
        tabela: 'usuarios',
        ipAddress: req.ip,
        userAgent: req.get('user-agent'),
        valoresNovos: { email }
      });

      throw new ErroHTTP('Email ou senha inválidos', 401, 'INVALID_CREDENTIALS');
    }

    if (usuario.status !== 'ativo') {
      throw new ErroHTTP('Usuário inativo ou bloqueado', 403, 'USER_INACTIVE');
    }

    // Atualizar último acesso
    await usuario.update({ ultimoAcesso: new Date() });

    // Gerar JWT
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, role: usuario.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    // Log de login bem-sucedido
    await LogAuditoria.create({
      usuarioId: usuario.id,
      acao: 'LOGIN',
      tabela: 'usuarios',
      registroId: usuario.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresNovos: { email }
    });

    return res.json({
      mensagem: 'Login realizado com sucesso',
      token,
      usuario: usuario.toJSON(),
      expiresIn: process.env.JWT_EXPIRES_IN
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Logout (invalidar token no frontend)
 */
const logout = async (req, res) => {
  try {
    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'LOGOUT',
      tabela: 'usuarios',
      registroId: req.usuarioId,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });

    return res.json({ mensagem: 'Logout realizado com sucesso' });
  } catch (error) {
    throw error;
  }
};

/**
 * Obter dados do usuário autenticado
 */
const obterPerfil = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.usuarioId);

    if (!usuario) {
      throw new ErroHTTP('Usuário não encontrado', 404, 'USER_NOT_FOUND');
    }

    // Se for vendedor, carregar dados do perfil de vendedor
    let dadosAdicionais = {};
    if (usuario.role === 'vendedor') {
      const vendedor = await Vendedor.findOne({ where: { usuarioId: usuario.id } });
      dadosAdicionais.vendedor = vendedor;
    }

    return res.json({
      usuario: usuario.toJSON(),
      ...dadosAdicionais
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Alterar senha do usuário autenticado
 */
const alterarSenha = async (req, res) => {
  const { senhaAtual, novaSenha } = req.body;

  try {
    const usuario = await Usuario.findByPk(req.usuarioId);

    if (!usuario) {
      throw new ErroHTTP('Usuário não encontrado', 404, 'USER_NOT_FOUND');
    }

    // Verificar senha atual
    const senhaValida = await usuario.validarSenha(senhaAtual);
    if (!senhaValida) {
      throw new ErroHTTP('Senha atual inválida', 401, 'INVALID_PASSWORD');
    }

    // Atualizar senha
    await usuario.update({ senhaHash: novaSenha });

    // Log de alteração de senha
    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'ALTERAR_SENHA',
      tabela: 'usuarios',
      registroId: usuario.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });

    return res.json({ mensagem: 'Senha alterada com sucesso' });
  } catch (error) {
    throw error;
  }
};

module.exports = {
  login,
  logout,
  obterPerfil,
  alterarSenha
};
