# Backend

## Stack
Node.js 18+ · Express 4 · Sequelize 6 · MySQL2 · JWT · bcryptjs

## Estrutura

| Caminho | Responsabilidade |
|---|---|
| `server.js` | Bootstrap do Express, middlewares globais, sync do banco |
| `config/database.js` | Instância Sequelize e teste de conexão |
| `models/` | Definições de tabela, hooks e associações |
| `middleware/auth.js` | `autenticar`, `verificarAdmin`, `verificarVendedor`, `verificarPermissaoVendedor` |
| `middleware/validation.js` | Validadores express-validator por rota |
| `middleware/errorHandler.js` | `tratarErro` global e classe `ErroHTTP` |
| `controllers/` | Lógica de negócio e gravação de auditoria |
| `routes/` | Composição de endpoint + middlewares |
| `scripts/seed.js` | Carga inicial de dados |

## Hooks relevantes

`Usuario.beforeCreate` e `Usuario.beforeUpdate` aplicam bcrypt em `senhaHash` quando o campo é modificado. `Usuario.toJSON()` remove `senhaHash` da serialização — a senha nunca sai da API.

## Códigos de erro

`NO_TOKEN` · `INVALID_TOKEN` · `TOKEN_EXPIRED` · `INVALID_USER` · `FORBIDDEN` · `INVALID_CREDENTIALS` · `EMAIL_DUPLICATE` · `USER_NOT_FOUND` · `NOT_FOUND`

## Links
- [[Endpoints]]
- [[Arquitetura Geral]]
- [[Padrões de Código]]
