# ADR-001 — JWT stateless em vez de sessão em servidor

**Data:** 2026-08-31
**Status:** Aceita

## Contexto
A API precisa autenticar usuários em uma VPS compartilhada, com frontend SPA separado do backend.

## Decisão
Autenticação via JWT assinado, sem armazenamento de sessão no servidor. Token com expiração de 24h.

## Consequências

**Positivas**
- Sem dependência de Redis ou store de sessão.
- Escala horizontal sem estado compartilhado.
- Frontend e backend podem ficar em domínios distintos sem complicação de cookie.

**Negativas**
- Não há revogação imediata de token. Um token vazado vale até expirar.
- Token guardado em `localStorage` fica exposto a XSS.

## Mitigações
- Expiração curta.
- Auditoria de login registra IP e user-agent para detecção de anomalia.
- Migração para cookie `httpOnly` + refresh token está no [[Backlog]].
