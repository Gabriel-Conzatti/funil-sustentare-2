# Frontend

## Stack
React · Vite · Axios

## Camada de acesso à API

`src/services/api.js` centraliza toda comunicação HTTP.

- **Request interceptor** — injeta `Authorization: Bearer <token>` a partir do `localStorage`.
- **Response interceptor** — em `401`, limpa `token` e `usuario` do storage e redireciona para `/login`.

Módulos exportados: `authAPI`, `adminAPI`, `agendamentosAPI`, `prospeccaosAPI`.

## Variáveis de ambiente

| Variável | Uso |
|---|---|
| `VITE_API_URL` | Base da API (`http://localhost:3001/api` em dev) |
| `VITE_APP_NAME` | Título da aplicação |

## Persistência de sessão

Token e dados do usuário ficam em `localStorage`. Não há refresh token implementado — expiração do JWT força novo login.

> Pendência conhecida: `localStorage` é vulnerável a XSS. Migrar para cookie `httpOnly` está no [[Backlog]].

## Links
- [[Arquitetura Geral]]
- [[Endpoints]]
