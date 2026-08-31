// backend/scripts/seed.js
/**
 * Script para popular banco de dados com dados de teste
 * Executar: npm run seed
 */

require('dotenv').config();
const sequelize = require('../config/database');
const { Usuario, Vendedor, Agendamento, Prospeccao, Configuracao } = require('../models');

const seed = async () => {
  try {
    // sync({ force: true }) dropa todas as tabelas — jamais em produção
    if (process.env.NODE_ENV === 'production') {
      console.error('❌ Seed bloqueado: NODE_ENV=production. Este script apaga todas as tabelas.');
      process.exit(1);
    }

    console.log('🌱 Iniciando seed do banco de dados...\n');

    // Sincronizar modelos
    await sequelize.sync({ force: true });
    console.log('✓ Banco de dados resetado\n');

    // ============================================================
    // Criar admin
    // ============================================================
    const admin = await Usuario.create({
      nome: 'Admin Sustentare',
      email: 'admin@sustentare.com',
      senhaHash: 'Admin@123456',
      role: 'admin',
      status: 'ativo'
    });
    console.log(`✓ Admin criado: ${admin.email}\n`);

    // ============================================================
    // Criar vendedores
    // ============================================================
    const vendedores = [
      {
        nome: 'Camila Rocha',
        email: 'camila@sustentare.com',
        cor: '#6c93f0',
        metaModelo: 'premio',
        metaPremio1: 10000,
        bonusPremio1: 100,
        metaPremio2: 20000,
        bonusPremio2: 250,
        metaPremio3: 30000,
        bonusPct: 2,
        premioNoMes: 24800
      },
      {
        nome: 'Bruno Ferreira',
        email: 'bruno@sustentare.com',
        cor: '#45c9b3',
        metaModelo: 'vendas',
        metaFaixas: [
          { min: 0, max: 10, valor: 10 },
          { min: 10, max: 15, valor: 15 },
          { min: 15, max: 20, valor: 20 },
          { min: 20, max: 30, valor: 25 },
          { min: 30, max: 999, valor: 40 }
        ],
        vendasNoMes: 14
      },
      {
        nome: 'Larissa Prado',
        email: 'larissa@sustentare.com',
        cor: '#e8a33d',
        metaModelo: 'premio',
        metaPremio1: 10000,
        bonusPremio1: 100,
        metaPremio2: 20000,
        bonusPremio2: 250,
        metaPremio3: 30000,
        bonusPct: 2,
        premioNoMes: 11200
      },
      {
        nome: 'Diego Amaral',
        email: 'diego@sustentare.com',
        cor: '#e5626b',
        metaModelo: 'vendas',
        metaFaixas: [
          { min: 0, max: 10, valor: 10 },
          { min: 10, max: 15, valor: 15 },
          { min: 15, max: 20, valor: 20 },
          { min: 20, max: 30, valor: 25 },
          { min: 30, max: 999, valor: 40 }
        ],
        vendasNoMes: 9
      }
    ];

    const usuariosVendedores = [];
    for (const vendData of vendedores) {
      const usuario = await Usuario.create({
        nome: vendData.nome,
        email: vendData.email,
        senhaHash: 'Vendedor@123456',
        role: 'vendedor',
        status: 'ativo',
        cor: vendData.cor
      });

      await Vendedor.create({
        usuarioId: usuario.id,
        metaModelo: vendData.metaModelo,
        metaPremio1: vendData.metaPremio1,
        bonusPremio1: vendData.bonusPremio1,
        metaPremio2: vendData.metaPremio2,
        bonusPremio2: vendData.bonusPremio2,
        metaPremio3: vendData.metaPremio3,
        bonusPct: vendData.bonusPct,
        premioNoMes: vendData.premioNoMes,
        metaFaixas: vendData.metaFaixas,
        vendasNoMes: vendData.vendasNoMes
      });

      usuariosVendedores.push(usuario);
      console.log(`✓ Vendedor criado: ${usuario.email}`);
    }

    console.log('\n');

    // ============================================================
    // Criar agendamentos de teste
    // ============================================================
    const hoje = new Date(2026, 7, 27); // 27 de agosto de 2026

    const agendamentosData = [
      {
        usuarioId: usuariosVendedores[0].id,
        nome: 'Alan Marcolim',
        telefone: '51 99123456',
        cidade: 'Triunfo',
        placa: 'TQ1001',
        modelo: 'Onix',
        origem: 'Renovação Perdida',
        vencimento: new Date(2026, 7, 34), // 7 dias depois
        produto: 'Automóvel',
        seguradora: 'Porto Seguro'
      },
      {
        usuarioId: usuariosVendedores[1].id,
        nome: 'Alcides Flores Machado',
        telefone: '51 99234567',
        cidade: 'Lajeado',
        placa: 'TQ1002',
        modelo: 'HB20',
        origem: 'Renovação Perdida',
        vencimento: new Date(2026, 7, 27),
        produto: 'Automóvel',
        seguradora: 'Tokio Marine'
      }
    ];

    for (const agData of agendamentosData) {
      const venc = agData.vencimento;
      const janelaFim = new Date(venc);
      janelaFim.setDate(janelaFim.getDate() - 5);
      const janelaInicio = new Date(janelaFim);
      janelaInicio.setDate(janelaInicio.getDate() - 2);

      await Agendamento.create({
        ...agData,
        janelaInicio,
        janelaFim,
        status: 'Pronto'
      });
    }
    console.log('✓ Agendamentos de teste criados\n');

    // ============================================================
    // Criar prospecções de teste
    // ============================================================
    const prospeccaosData = [
      {
        usuarioId: usuariosVendedores[0].id,
        nome: 'Geovani Oliveira',
        telefone: '51 99345678',
        cidade: 'Montenegro',
        grupo: 'Indicações - Agosto',
        produto: 'Vida',
        seguradora: 'Porto Seguro',
        indicadoPor: 'Marcos Andrade (cliente)'
      },
      {
        usuarioId: usuariosVendedores[2].id,
        nome: 'Gessica Lopes da Silva',
        telefone: '51 99456789',
        cidade: 'Estrada',
        grupo: 'Frota - Zona Sul',
        produto: 'Frota',
        seguradora: 'Azul Seguros'
      }
    ];

    for (const prospData of prospeccaosData) {
      await Prospeccao.create({
        ...prospData,
        status: 'Pronto'
      });
    }
    console.log('✓ Prospecções de teste criadas\n');

    // ============================================================
    // Configurações globais
    // ============================================================
    const configs = [
      { chave: 'cidades', valor: ['Triunfo', 'Lajeado', 'Porto Alegre', 'Montenegro', 'Taquari', 'Estrada', 'Univates'] },
      { chave: 'seguradoras', valor: ['Porto Seguro', 'Tokio Marine', 'Azul Seguros', 'HDI Seguros', 'Allianz'] },
      { chave: 'produtos', valor: ['Automóvel', 'Vida', 'Vida em Grupo', 'Residencial', 'Empresarial', 'Responsabilidade Civil', 'Frota', 'Energia Solar', 'Equipamentos Agrícolas', 'Consórcio', 'Equipamentos em Geral'] },
      { chave: 'motivos_perda', valor: ['Preço', 'Foi com concorrente', 'Sem retorno', 'Desistiu', 'Não é o momento'] }
    ];

    for (const config of configs) {
      await Configuracao.create(config);
    }
    console.log('✓ Configurações globais criadas\n');

    console.log(`
╔════════════════════════════════════════════╗
║  🌱 SEED CONCLUÍDO COM SUCESSO!            ║
╠════════════════════════════════════════════╣
║  Admin:                                    ║
║    Email: admin@sustentare.com             ║
║    Senha: Admin@123456                     ║
╠════════════════════════════════════════════╣
║  Vendedores (todos com senha):             ║
║    Senha: Vendedor@123456                  ║
║    - camila@sustentare.com                 ║
║    - bruno@sustentare.com                  ║
║    - larissa@sustentare.com                ║
║    - diego@sustentare.com                  ║
╚════════════════════════════════════════════╝
    `);

    await sequelize.close();
  } catch (error) {
    console.error('❌ Erro no seed:', error);
    process.exit(1);
  }
};

seed();
