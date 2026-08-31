# Banco de Dados

## Engine
MySQL 5.7+ / MariaDB · charset `utf8mb4` · InnoDB

## Conexão

Configurada em `backend/config/database.js` via variáveis de ambiente. Convenções aplicadas globalmente:

- `timestamps: true` — todo modelo tem `criado_em` / `atualizado_em`
- `underscored: true` — colunas em `snake_case`, atributos em `camelCase`
- `pool.max: 5` — adequado a hospedagem compartilhada

## Usuário de aplicação

A API **nunca** conecta como `root`. Usa `sustentare_app`, com privilégios restritos ao schema `sustentare_crm`.

```sql
CREATE USER 'sustentare_app'@'localhost' IDENTIFIED BY '<senha>';
GRANT ALL PRIVILEGES ON sustentare_crm.* TO 'sustentare_app'@'localhost';
FLUSH PRIVILEGES;
```

## Sincronização

`sequelize.sync({ alter: false })` no boot — o schema é gerido por `database.sql`, não pelo ORM. Alterações estruturais passam por migration manual.

## Links
- [[Modelo de Dados]]
- [[Migrations]]
- [[Backup e Restauração]]
