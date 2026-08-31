# Ambiente de Desenvolvimento

## Variáveis — backend/.env

| Variável | Exemplo dev | Observação |
|---|---|---|
| `NODE_ENV` | `development` | Controla verbosidade de log e exposição de `detalhes` no erro |
| `PORT` | `3001` | |
| `DB_HOST` | `localhost` | |
| `DB_PORT` | `3306` | |
| `DB_NAME` | `sustentare_crm` | |
| `DB_USER` | `sustentare_app` | Nunca `root` |
| `DB_PASSWORD` | — | Somente no `.env`, jamais versionado |
| `JWT_SECRET` | — | Mínimo 32 caracteres aleatórios |
| `JWT_EXPIRES_IN` | `24h` | |
| `CORS_ORIGIN` | `http://localhost:5173` | Lista separada por vírgula |
| `RATE_LIMIT_WINDOW_MS` | `900000` | |
| `RATE_LIMIT_MAX_REQUESTS` | `100` | |

## Variáveis — frontend/.env

| Variável | Exemplo dev |
|---|---|
| `VITE_API_URL` | `http://localhost:3001/api` |
| `VITE_APP_NAME` | `Sustentare CRM` |

## Regra de segredos

`.env` está no `.gitignore`. Alterações em variáveis exigem atualizar `.env.example` com **placeholder**, nunca com valor real.

## Links
- [[Como Executar]]
- [[VPS Hostinger]]
