# Endpoints

Base: `/api` · Autenticação: `Authorization: Bearer <jwt>`

## Auth — `/api/auth`

| Método | Rota | Proteção | Descrição |
|---|---|---|---|
| POST | `/login` | pública (rate limit 5/15min) | Retorna `token`, `usuario`, `expiresIn` |
| POST | `/logout` | autenticado | Registra saída em auditoria |
| GET | `/perfil` | autenticado | Usuário + perfil de vendedor |
| POST | `/alterar-senha` | autenticado | Exige `senhaAtual` |

## Admin — `/api/admin`

Todas exigem `role = admin`.

| Método | Rota | Descrição |
|---|---|---|
| GET | `/usuarios` | Lista paginada (`pagina`, `limite`, `role`, `status`) |
| POST | `/usuarios` | Cria usuário; vendedor ganha perfil de metas |
| GET | `/usuarios/:id` | Detalhe |
| PUT | `/usuarios/:id` | Atualiza `nome`, `status`, `cor` |
| POST | `/usuarios/:id/resetar-senha` | Reset administrativo |
| DELETE | `/usuarios/:id` | Exclusão em cascata |
| GET | `/estatisticas` | Totais agregados |

## Leads — `/api/leads`

Exigem `role` em `[vendedor, admin]`. Vendedor vê apenas os próprios registros.

| Método | Rota |
|---|---|
| GET / POST | `/agendamentos` |
| GET / PUT / DELETE | `/agendamentos/:id` |
| GET / POST | `/prospeccoes` |
| GET / PUT / DELETE | `/prospeccoes/:id` |

Filtros de listagem: `pagina`, `limite`, `status`, `origem`, `cidade`, `usuarioId` (somente admin).

## Utilitário

| Método | Rota | Descrição |
|---|---|---|
| GET | `/health` | Status e timestamp |

## Formato de erro

```json
{ "erro": "Descrição", "codigo": "CODIGO_ERRO", "campos": [] }
```

`detalhes` só aparece em `NODE_ENV=development`.

## Links
- [[Backend]]
- [[Requisitos Funcionais]]
