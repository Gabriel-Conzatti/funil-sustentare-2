# Problemas Conhecidos

## PC-01 — IP real não identificado atrás do proxy
**Severidade:** alta · **Status:** resolvido em 2026-08-31
**Sintoma:** com Nginx na frente, `req.ip` retornava `127.0.0.1` para todos os clientes.
**Impacto:** o rate limit de login contava tentativas do servidor inteiro em vez de por cliente — um atacante consumiria a cota e derrubaria o login de todos. A auditoria gravava IP inútil.
**Correção:** `app.set('trust proxy', 1)` aplicado antes dos middlewares.

## PC-02 — Seed é destrutivo
**Severidade:** alta em produção · **Status:** mitigado em 2026-08-31
**Sintoma:** `scripts/seed.js` roda `sync({ force: true })`, que dropa e recria todas as tabelas.
**Impacto:** execução acidental na VPS apagaria a base inteira.
**Mitigação:** guarda no script abortando quando `NODE_ENV=production`. A proteção depende da variável estar corretamente definida no servidor.

## PC-04 — Token sem revogação
**Severidade:** média
**Sintoma:** logout apenas registra auditoria; o JWT continua válido até expirar.
**Impacto:** token vazado permanece utilizável por até 24h.
**Mitigação:** expiração curta. Solução definitiva no [[Backlog]] (refresh token + denylist).

## PC-05 — Token em `localStorage`
**Severidade:** média
**Impacto:** XSS no frontend permite exfiltrar a sessão.
**Mitigação:** cookie `httpOnly` — ver [[ADR-001 - Autenticação JWT stateless]].

## PC-06 — Ausência de testes automatizados
**Severidade:** média
**Impacto:** regressões em permissões ou cálculo de janela passam despercebidas.
**Correção:** [[Plano de Testes]].

## Links
- [[Backlog]]
