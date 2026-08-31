# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versionamento semântico.

## [Não publicado]

### Adicionado
- Estrutura completa do backend: Express, Sequelize, 6 models, 3 middlewares, 3 controllers, 3 grupos de rotas.
- Autenticação JWT com papéis `admin` e `vendedor`.
- Criação de usuários exclusivamente pelo painel admin.
- CRUD de agendamentos com cálculo automático da janela de compra.
- CRUD de prospecções.
- Frontend React (Vite + React Router 7): login com JWT, rotas protegidas por papel, telas de agendamentos, prospecções, usuários (admin) e perfil, todas consumindo a API.
- Schema específico para Hostinger em `database.hostinger.sql` (sem CREATE DATABASE/USER/triggers).
- Trilha de auditoria em `logs_auditoria` com IP, user-agent e valores antes/depois.
- Rate limiting global e específico para login.
- Schema MySQL em `database.sql` com 7 tabelas e índices.
- Script de seed para ambiente de desenvolvimento.
- Cliente HTTP no frontend com injeção de token e tratamento de 401.
- Vault Obsidian com requisitos, arquitetura, ADRs e guias de deploy.
- Versionamento Git com `.gitignore` cobrindo segredos, dumps e artefatos.

### Segurança
- Hash de senha com bcrypt (10 rounds).
- Política de senha forte na criação e no reset.
- Prevenção de SQL injection por ORM parametrizado.
- Headers de segurança via Helmet e CORS restrito por whitelist.
- `email` e `role` imutáveis após criação, evitando escalonamento de privilégio.

## Links
- [[Diário de Desenvolvimento]]
