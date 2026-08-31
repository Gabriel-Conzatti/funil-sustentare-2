# Frontend

## Stack
React 18 · Vite 5 · React Router 7 · Axios

## Estrutura

| Caminho | Responsabilidade |
|---|---|
| `src/main.jsx` | Bootstrap: `BrowserRouter` + `AuthProvider` |
| `src/App.jsx` | Definição das rotas e proteção por papel |
| `src/context/AuthContext.jsx` | Sessão, login/logout, restauração do `localStorage` |
| `src/components/ProtectedRoute.jsx` | Bloqueia rota sem sessão; `somenteAdmin` para área admin |
| `src/components/AppLayout.jsx` | Sidebar, navegação e botão sair |
| `src/components/Modal.jsx` | Modal reutilizável |
| `src/pages/Login.jsx` | Tela de login |
| `src/pages/Agendamentos.jsx` | Lista/cria/edita status/exclui agendamentos |
| `src/pages/Prospeccoes.jsx` | Lista/cria/edita status/exclui prospecções |
| `src/pages/AdminUsuarios.jsx` | Criação interna de usuários (admin) |
| `src/pages/Perfil.jsx` | Dados da conta e alteração de senha |
| `src/services/api.js` | Cliente Axios com interceptors |
| `src/utils/constants.js` | Enums do domínio e formatadores |

## Camada de acesso à API

`src/services/api.js` centraliza toda comunicação HTTP.

- **Request interceptor** — injeta `Authorization: Bearer <token>` a partir do `localStorage`.
- **Response interceptor** — em `401`, limpa `token`/`usuario` e redireciona para `/login`, exceto no próprio endpoint de login (para a tela exibir o erro).

Módulos exportados: `authAPI`, `adminAPI`, `agendamentosAPI`, `prospeccaosAPI`.

## Roteamento

| Rota | Proteção |
|---|---|
| `/login` | pública |
| `/agendamentos` | autenticado |
| `/prospeccoes` | autenticado |
| `/admin/usuarios` | admin |
| `/perfil` | autenticado |

## Variáveis de ambiente

| Variável | Uso |
|---|---|
| `VITE_API_URL` | Base da API (`http://localhost:3001/api` em dev) |
| `VITE_APP_NAME` | Título da aplicação |

## Persistência de sessão

Token e dados do usuário ficam em `localStorage`. Não há refresh token — expiração do JWT força novo login.

> Pendência conhecida: `localStorage` é vulnerável a XSS. Migrar para cookie `httpOnly` está no [[Backlog]].

## Links
- [[Arquitetura Geral]]
- [[Endpoints]]
