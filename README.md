# Sustentare CRM

CRM de gestão de vendas de seguros — controle de agendamentos (renovações com janela de compra), prospecções, metas de vendedores e painel administrativo.

## Stack

| Camada | Tecnologia |
|---|---|
| Backend | Node.js + Express + Sequelize |
| Banco | MySQL 5.7+ |
| Auth | JWT + bcryptjs |
| Frontend | React + Vite |
| Deploy | VPS Hostinger + PM2 + Nginx |

## Estrutura

```
Sustentare/
├── backend/            API REST (Express + Sequelize)
├── frontend/           SPA React
├── docs/obsidian/      Vault de documentação do projeto
├── database.sql        Schema MySQL
└── *.md                Guias de setup, segurança e checklist
```

## Início rápido

```bash
# Backend
cd backend && npm install
cp .env.example .env      # preencher credenciais
npm run seed
npm run dev

# Frontend
cd frontend && npm install
cp .env.example .env
npm run dev
```

Detalhes em [QUICK_START.md](QUICK_START.md) e [SETUP_CHECKLIST.md](SETUP_CHECKLIST.md).

## Segurança

Credenciais **nunca** são versionadas. Use `.env` local (ignorado pelo Git) e `.env.example` como referência. Ver [SECURITY.md](SECURITY.md).

## Documentação

O Vault Obsidian em `docs/obsidian/` é a fonte de verdade de requisitos, arquitetura, decisões técnicas e histórico.

## Convenções de commit

Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `infra:`
