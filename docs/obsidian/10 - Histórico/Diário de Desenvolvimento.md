# Diário de Desenvolvimento

## 2026-08-31 — Fundação do backend e versionamento

**Contexto**
Protótipo React existente (`sustentare-crm.jsx`) operava com dados em memória. Necessário backend persistente com autenticação por papel e hospedagem em VPS Hostinger.

**Feito**
- Modelagem do banco em `database.sql` — 7 tabelas, índices em campos de filtro, configurações iniciais.
- Camada Sequelize completa com hooks de hash e associações.
- Middlewares de autenticação, RBAC, validação e tratamento de erro.
- Controllers de auth, admin e leads, com auditoria em toda operação de escrita.
- `server.js` com Helmet, CORS, rate limit e handler global de erro.
- Seed de desenvolvimento.
- Repositório Git inicializado em `main`, `.gitignore` cobrindo `.env`, dumps e artefatos.
- Vault Obsidian criado com requisitos, arquitetura, ADRs, deploy e testes.

**Decisões**
- [[ADR-001 - Autenticação JWT stateless]]
- [[ADR-002 - Sequelize como barreira anti-SQL-injection]]
- `email` e `role` imutáveis após criação.
- Schema gerido por SQL versionado, não por `sync({ alter: true })`.

**Pendências identificadas e corrigidas na mesma sessão**
- `app.set('trust proxy', 1)` ausente — quebrava rate limit e auditoria de IP atrás do Nginx. Corrigido.
- `scripts/seed.js` rodava `sync({ force: true })` sem guarda — risco de apagar produção. Guarda por `NODE_ENV` adicionada.

**Pendência em aberto**
- Sem suíte de testes automatizados.

Registradas em [[Backlog]] e [[Problemas Conhecidos]].

**Próximo passo**
Publicar no GitHub, provisionar a VPS e validar o fluxo de login ponta a ponta.
