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

## 2026-08-31 — Frontend integrado à API e preparação do Hostinger

**Contexto**
O protótipo `sustentare-crm.jsx` operava com dados em memória e nunca foi salvo no repositório. Banco criado no hosting compartilhado (`u278435480_Funil_Sust`), não na VPS.

**Feito**
- App React montado do zero (Vite + React Router 7): `AuthContext`, `ProtectedRoute`, `AppLayout`, `Modal` e as páginas Login, Agendamentos, Prospecções, AdminUsuarios e Perfil.
- Remoção total de dados em memória — todas as telas consomem a API via `services/api.js`.
- Login com JWT em `localStorage`, rotas protegidas por papel, área admin restrita.
- `database.hostinger.sql` sem `CREATE DATABASE/USE/USER` e sem triggers, pronto para importar no phpMyAdmin.
- React Router atualizado para v7 — zerou as vulnerabilidades de produção.
- Build de produção validado (106 módulos, 0 erros).

**Decisões**
- Arquitetura definida: API na VPS conectando ao MySQL do compartilhado via Remote MySQL (hosting compartilhado não roda Node persistente).
- Interface reconstruída fielmente ao domínio documentado, já que o protótipo original não era recuperável.

**Pendências**
- 2 vulnerabilidades dev-only em Vite/esbuild (fix exige Vite 7 major). Produção limpa.
- Ativar Remote MySQL e liberar o IP da VPS — ação de painel, pendente do usuário.
- Sem suíte de testes automatizados.

**Próximo passo**
Provisionar banco (importar `database.hostinger.sql`), subir a API na VPS com Remote MySQL e validar login ponta a ponta.
