// backend/controllers/adminController.js
const { Usuario, Vendedor, LogAuditoria } = require('../models');
const { ErroHTTP } = require('../middleware/errorHandler');

/**
 * Listar todos os usuários (admin only)
 */
const listarUsuarios = async (req, res) => {
  try {
    const { pagina = 1, limite = 20, role, status } = req.query;
    const offset = (pagina - 1) * limite;

    const where = {};
    if (role) where.role = role;
    if (status) where.status = status;

    const { count, rows } = await Usuario.findAndCountAll({
      where,
      offset: parseInt(offset),
      limit: parseInt(limite),
      order: [['criadoEm', 'DESC']],
      attributes: { exclude: ['senhaHash'] }
    });

    return res.json({
      total: count,
      pagina: parseInt(pagina),
      limite: parseInt(limite),
      totalPaginas: Math.ceil(count / limite),
      usuarios: rows
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Criar novo usuário (admin only)
 */
const criarUsuario = async (req, res) => {
  const { nome, email, senha, role = 'vendedor' } = req.body;

  try {
    // Verificar se email já existe
    const usuarioExistente = await Usuario.findOne({ where: { email: email.toLowerCase() } });
    if (usuarioExistente) {
      throw new ErroHTTP('Email já cadastrado no sistema', 409, 'EMAIL_DUPLICATE');
    }

    // Criar usuário
    const usuario = await Usuario.create({
      nome,
      email: email.toLowerCase(),
      senhaHash: senha,
      role,
      status: 'ativo'
    });

    // Se for vendedor, criar perfil de vendedor
    if (role === 'vendedor') {
      await Vendedor.create({
        usuarioId: usuario.id,
        metaModelo: 'premio',
        metaPremio1: 10000,
        bonusPremio1: 100,
        metaPremio2: 20000,
        bonusPremio2: 250,
        metaPremio3: 30000,
        bonusPct: 2
      });
    }

    // Log de criação
    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'CRIAR_USUARIO',
      tabela: 'usuarios',
      registroId: usuario.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresNovos: { nome, email, role }
    });

    return res.status(201).json({
      mensagem: 'Usuário criado com sucesso',
      usuario: usuario.toJSON()
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Obter detalhes de um usuário (admin only)
 */
const obterUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id, {
      attributes: { exclude: ['senhaHash'] },
      include: [
        {
          model: Vendedor,
          as: 'vendedor',
          required: false
        }
      ]
    });

    if (!usuario) {
      throw new ErroHTTP('Usuário não encontrado', 404, 'USER_NOT_FOUND');
    }

    return res.json(usuario);
  } catch (error) {
    throw error;
  }
};

/**
 * Atualizar usuário (admin only)
 */
const atualizarUsuario = async (req, res) => {
  const { nome, status, cor } = req.body;

  try {
    const usuario = await Usuario.findByPk(req.params.id);

    if (!usuario) {
      throw new ErroHTTP('Usuário não encontrado', 404, 'USER_NOT_FOUND');
    }

    const valoresAntigos = {
      nome: usuario.nome,
      status: usuario.status,
      cor: usuario.cor
    };

    // Atualizar apenas campos permitidos
    if (nome) usuario.nome = nome;
    if (status) usuario.status = status;
    if (cor) usuario.cor = cor;

    await usuario.save();

    // Log de atualização
    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'ATUALIZAR_USUARIO',
      tabela: 'usuarios',
      registroId: usuario.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresAntigos,
      valoresNovos: { nome, status, cor }
    });

    return res.json({
      mensagem: 'Usuário atualizado com sucesso',
      usuario: usuario.toJSON()
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Resetar senha de usuário (admin only)
 */
const resetarSenha = async (req, res) => {
  const { novaSenha } = req.body;

  try {
    const usuario = await Usuario.findByPk(req.params.id);

    if (!usuario) {
      throw new ErroHTTP('Usuário não encontrado', 404, 'USER_NOT_FOUND');
    }

    await usuario.update({ senhaHash: novaSenha });

    // Log de reset de senha
    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'RESETAR_SENHA',
      tabela: 'usuarios',
      registroId: usuario.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresNovos: { email: usuario.email }
    });

    return res.json({ mensagem: 'Senha resetada com sucesso' });
  } catch (error) {
    throw error;
  }
};

/**
 * Deletar usuário (admin only)
 */
const deletarUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);

    if (!usuario) {
      throw new ErroHTTP('Usuário não encontrado', 404, 'USER_NOT_FOUND');
    }

    // Log de deleção ANTES de deletar
    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'DELETAR_USUARIO',
      tabela: 'usuarios',
      registroId: usuario.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresAntigos: { nome: usuario.nome, email: usuario.email }
    });

    await usuario.destroy();

    return res.json({ mensagem: 'Usuário deletado com sucesso' });
  } catch (error) {
    throw error;
  }
};

/**
 * Obter estatísticas gerais do sistema
 */
const obterEstatisticas = async (req, res) => {
  try {
    const totalUsuarios = await Usuario.count();
    const totalVendedores = await Vendedor.count();
    const usuariosAtivos = await Usuario.count({ where: { status: 'ativo' } });
    const usuariosBloqueados = await Usuario.count({ where: { status: 'bloqueado' } });

    return res.json({
      totalUsuarios,
      totalVendedores,
      usuariosAtivos,
      usuariosBloqueados
    });
  } catch (error) {
    throw error;
  }
};

module.exports = {
  listarUsuarios,
  criarUsuario,
  obterUsuario,
  atualizarUsuario,
  resetarSenha,
  deletarUsuario,
  obterEstatisticas
};
