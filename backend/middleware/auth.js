// backend/middleware/auth.js
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');

/**
 * Verifica token JWT e valida acesso
 */
const autenticar = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        erro: 'Token não fornecido',
        codigo: 'NO_TOKEN'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const usuario = await Usuario.findByPk(decoded.id);

    if (!usuario || usuario.status !== 'ativo') {
      return res.status(401).json({
        erro: 'Usuário inválido ou inativo',
        codigo: 'INVALID_USER'
      });
    }

    req.usuario = usuario;
    req.usuarioId = usuario.id;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        erro: 'Token expirado',
        codigo: 'TOKEN_EXPIRED'
      });
    }

    return res.status(401).json({
      erro: 'Token inválido',
      codigo: 'INVALID_TOKEN',
      detalhes: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Verifica se usuário é admin
 */
const verificarAdmin = (req, res, next) => {
  if (req.usuario?.role !== 'admin') {
    return res.status(403).json({
      erro: 'Acesso negado. Apenas administradores podem executar esta ação.',
      codigo: 'FORBIDDEN'
    });
  }
  next();
};

/**
 * Verifica se usuário é vendedor
 */
const verificarVendedor = (req, res, next) => {
  if (req.usuario?.role !== 'vendedor' && req.usuario?.role !== 'admin') {
    return res.status(403).json({
      erro: 'Acesso negado. Apenas vendedores podem executar esta ação.',
      codigo: 'FORBIDDEN'
    });
  }
  next();
};

/**
 * Verifica se usuário tem permissão para acessar dados de um vendedor específico
 * (admin pode acessar todos, vendedor apenas seus dados)
 */
const verificarPermissaoVendedor = (req, res, next) => {
  const usuarioIdRequisitado = parseInt(req.params.usuarioId || req.body.usuarioId);

  if (req.usuario.role === 'admin') {
    next();
  } else if (req.usuario.id === usuarioIdRequisitado) {
    next();
  } else {
    return res.status(403).json({
      erro: 'Você não tem permissão para acessar dados de outro vendedor',
      codigo: 'FORBIDDEN'
    });
  }
};

module.exports = {
  autenticar,
  verificarAdmin,
  verificarVendedor,
  verificarPermissaoVendedor
};
