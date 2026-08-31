// backend/controllers/leadsController.js
const { Agendamento, Prospeccao, LogAuditoria } = require('../models');
const { Op } = require('sequelize');
const { ErroHTTP } = require('../middleware/errorHandler');

// ============================================================
// AGENDAMENTOS
// ============================================================

/**
 * Listar agendamentos do vendedor autenticado (ou todos se admin)
 */
const listarAgendamentos = async (req, res) => {
  try {
    const {
      pagina = 1,
      limite = 20,
      status,
      origem,
      cidade,
      usuarioId: filtroUsuarioId
    } = req.query;

    const offset = (pagina - 1) * limite;
    const where = {};

    // Admin pode filtrar por usuário, vendedor vê apenas seus leads
    if (req.usuario.role === 'admin' && filtroUsuarioId) {
      where.usuarioId = filtroUsuarioId;
    } else {
      where.usuarioId = req.usuarioId;
    }

    if (status) where.status = status;
    if (origem) where.origem = origem;
    if (cidade) where.cidade = cidade;

    const { count, rows } = await Agendamento.findAndCountAll({
      where,
      offset: parseInt(offset),
      limit: parseInt(limite),
      order: [['vencimento', 'ASC']],
      include: ['vendedor']
    });

    return res.json({
      total: count,
      pagina: parseInt(pagina),
      limite: parseInt(limite),
      totalPaginas: Math.ceil(count / limite),
      agendamentos: rows
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Criar novo agendamento
 */
const criarAgendamento = async (req, res) => {
  const { nome, telefone, cidade, placa, modelo, origem, vencimento, produto, seguradora, cpf, email, observacoes } = req.body;

  try {
    // Calcular janela de contato (5-7 dias úteis antes do vencimento)
    const dataVencimento = new Date(vencimento);
    const janelaFim = new Date(dataVencimento);
    janelaFim.setDate(janelaFim.getDate() - 5);

    const janelaInicio = new Date(janelaFim);
    janelaInicio.setDate(janelaInicio.getDate() - 2);

    const agendamento = await Agendamento.create({
      usuarioId: req.usuarioId,
      nome,
      telefone,
      cidade,
      placa,
      modelo,
      origem,
      vencimento: dataVencimento,
      janelaInicio,
      janelaFim,
      produto,
      seguradora,
      cpf,
      email,
      observacoes,
      status: 'Pronto'
    });

    // Log de criação
    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'CRIAR_AGENDAMENTO',
      tabela: 'agendamentos',
      registroId: agendamento.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresNovos: { nome, origem, produto }
    });

    return res.status(201).json({
      mensagem: 'Agendamento criado com sucesso',
      agendamento
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Obter um agendamento específico
 */
const obterAgendamento = async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id, {
      include: ['vendedor']
    });

    if (!agendamento) {
      throw new ErroHTTP('Agendamento não encontrado', 404, 'AGENDAMENTO_NOT_FOUND');
    }

    // Verificar permissão
    if (req.usuario.role !== 'admin' && agendamento.usuarioId !== req.usuarioId) {
      throw new ErroHTTP('Você não tem permissão para acessar este agendamento', 403, 'FORBIDDEN');
    }

    return res.json(agendamento);
  } catch (error) {
    throw error;
  }
};

/**
 * Atualizar agendamento
 */
const atualizarAgendamento = async (req, res) => {
  const { nome, status, subEtapa, seguradora, observacoes, reengajado, ultimoContato, ...outros } = req.body;

  try {
    const agendamento = await Agendamento.findByPk(req.params.id);

    if (!agendamento) {
      throw new ErroHTTP('Agendamento não encontrado', 404, 'AGENDAMENTO_NOT_FOUND');
    }

    if (req.usuario.role !== 'admin' && agendamento.usuarioId !== req.usuarioId) {
      throw new ErroHTTP('Você não tem permissão para atualizar este agendamento', 403, 'FORBIDDEN');
    }

    const valoresAntigos = {
      nome: agendamento.nome,
      status: agendamento.status,
      subEtapa: agendamento.subEtapa
    };

    // Atualizar campos permitidos
    if (nome) agendamento.nome = nome;
    if (status) agendamento.status = status;
    if (subEtapa !== undefined) agendamento.subEtapa = subEtapa;
    if (seguradora) agendamento.seguradora = seguradora;
    if (observacoes) agendamento.observacoes = observacoes;
    if (reengajado !== undefined) agendamento.reengajado = reengajado;
    if (ultimoContato) agendamento.ultimoContato = ultimoContato;

    Object.assign(agendamento, outros);

    await agendamento.save();

    // Log de atualização
    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'ATUALIZAR_AGENDAMENTO',
      tabela: 'agendamentos',
      registroId: agendamento.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresAntigos,
      valoresNovos: { status, subEtapa }
    });

    return res.json({
      mensagem: 'Agendamento atualizado com sucesso',
      agendamento
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Deletar agendamento
 */
const deletarAgendamento = async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id);

    if (!agendamento) {
      throw new ErroHTTP('Agendamento não encontrado', 404, 'AGENDAMENTO_NOT_FOUND');
    }

    if (req.usuario.role !== 'admin' && agendamento.usuarioId !== req.usuarioId) {
      throw new ErroHTTP('Você não tem permissão para deletar este agendamento', 403, 'FORBIDDEN');
    }

    // Log de deleção
    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'DELETAR_AGENDAMENTO',
      tabela: 'agendamentos',
      registroId: agendamento.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresAntigos: { nome: agendamento.nome }
    });

    await agendamento.destroy();

    return res.json({ mensagem: 'Agendamento deletado com sucesso' });
  } catch (error) {
    throw error;
  }
};

// ============================================================
// PROSPECÇÕES
// ============================================================

/**
 * Listar prospecções
 */
const listarProspeccoes = async (req, res) => {
  try {
    const {
      pagina = 1,
      limite = 20,
      status,
      grupo,
      produto,
      usuarioId: filtroUsuarioId
    } = req.query;

    const offset = (pagina - 1) * limite;
    const where = {};

    if (req.usuario.role === 'admin' && filtroUsuarioId) {
      where.usuarioId = filtroUsuarioId;
    } else {
      where.usuarioId = req.usuarioId;
    }

    if (status) where.status = status;
    if (grupo) where.grupo = grupo;
    if (produto) where.produto = produto;

    const { count, rows } = await Prospeccao.findAndCountAll({
      where,
      offset: parseInt(offset),
      limit: parseInt(limite),
      order: [['criadoEm', 'DESC']],
      include: ['vendedor']
    });

    return res.json({
      total: count,
      pagina: parseInt(pagina),
      limite: parseInt(limite),
      totalPaginas: Math.ceil(count / limite),
      prospeccoes: rows
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Criar prospecção
 */
const criarProspeccao = async (req, res) => {
  const { nome, telefone, cidade, grupo, produto, seguradora, cpf, email, observacoes, indicadoPor } = req.body;

  try {
    const prospeccao = await Prospeccao.create({
      usuarioId: req.usuarioId,
      nome,
      telefone,
      cidade,
      grupo,
      produto,
      seguradora,
      cpf,
      email,
      observacoes,
      indicadoPor,
      status: 'Pronto'
    });

    // Log
    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'CRIAR_PROSPECCAO',
      tabela: 'prospeccoes',
      registroId: prospeccao.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresNovos: { nome, grupo, produto }
    });

    return res.status(201).json({
      mensagem: 'Prospecção criada com sucesso',
      prospeccao
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Obter prospecção
 */
const obterProspeccao = async (req, res) => {
  try {
    const prospeccao = await Prospeccao.findByPk(req.params.id, {
      include: ['vendedor']
    });

    if (!prospeccao) {
      throw new ErroHTTP('Prospecção não encontrada', 404, 'PROSPECCAO_NOT_FOUND');
    }

    if (req.usuario.role !== 'admin' && prospeccao.usuarioId !== req.usuarioId) {
      throw new ErroHTTP('Você não tem permissão para acessar esta prospecção', 403, 'FORBIDDEN');
    }

    return res.json(prospeccao);
  } catch (error) {
    throw error;
  }
};

/**
 * Atualizar prospecção
 */
const atualizarProspeccao = async (req, res) => {
  const { nome, status, subEtapa, seguradora, observacoes, reengajado, ultimoContato, ...outros } = req.body;

  try {
    const prospeccao = await Prospeccao.findByPk(req.params.id);

    if (!prospeccao) {
      throw new ErroHTTP('Prospecção não encontrada', 404, 'PROSPECCAO_NOT_FOUND');
    }

    if (req.usuario.role !== 'admin' && prospeccao.usuarioId !== req.usuarioId) {
      throw new ErroHTTP('Você não tem permissão para atualizar esta prospecção', 403, 'FORBIDDEN');
    }

    const valoresAntigos = {
      nome: prospeccao.nome,
      status: prospeccao.status,
      subEtapa: prospeccao.subEtapa
    };

    if (nome) prospeccao.nome = nome;
    if (status) prospeccao.status = status;
    if (subEtapa !== undefined) prospeccao.subEtapa = subEtapa;
    if (seguradora) prospeccao.seguradora = seguradora;
    if (observacoes) prospeccao.observacoes = observacoes;
    if (reengajado !== undefined) prospeccao.reengajado = reengajado;
    if (ultimoContato) prospeccao.ultimoContato = ultimoContato;

    Object.assign(prospeccao, outros);

    await prospeccao.save();

    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'ATUALIZAR_PROSPECCAO',
      tabela: 'prospeccoes',
      registroId: prospeccao.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresAntigos,
      valoresNovos: { status, subEtapa }
    });

    return res.json({
      mensagem: 'Prospecção atualizada com sucesso',
      prospeccao
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Deletar prospecção
 */
const deletarProspeccao = async (req, res) => {
  try {
    const prospeccao = await Prospeccao.findByPk(req.params.id);

    if (!prospeccao) {
      throw new ErroHTTP('Prospecção não encontrada', 404, 'PROSPECCAO_NOT_FOUND');
    }

    if (req.usuario.role !== 'admin' && prospeccao.usuarioId !== req.usuarioId) {
      throw new ErroHTTP('Você não tem permissão para deletar esta prospecção', 403, 'FORBIDDEN');
    }

    await LogAuditoria.create({
      usuarioId: req.usuarioId,
      acao: 'DELETAR_PROSPECCAO',
      tabela: 'prospeccoes',
      registroId: prospeccao.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      valoresAntigos: { nome: prospeccao.nome }
    });

    await prospeccao.destroy();

    return res.json({ mensagem: 'Prospecção deletada com sucesso' });
  } catch (error) {
    throw error;
  }
};

module.exports = {
  // Agendamentos
  listarAgendamentos,
  criarAgendamento,
  obterAgendamento,
  atualizarAgendamento,
  deletarAgendamento,
  // Prospecções
  listarProspeccoes,
  criarProspeccao,
  obterProspeccao,
  atualizarProspeccao,
  deletarProspeccao
};
