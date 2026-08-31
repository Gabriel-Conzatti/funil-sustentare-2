# Migrations

## Estratégia

O schema é versionado em `database.sql` na raiz. O ORM roda com `sync({ alter: false })` — **não** altera estrutura automaticamente. Isso evita mudanças silenciosas em produção.

## Procedimento para alterar schema

1. Editar `database.sql` com a estrutura final.
2. Criar script incremental em `backend/migrations/NNN-descricao.sql`.
3. Ajustar o model Sequelize correspondente.
4. Testar em base local restaurada de backup de produção.
5. Registrar aqui na tabela abaixo.
6. Aplicar em produção **após backup**.

## Histórico

| # | Data | Descrição | Aplicada em prod |
|---|---|---|---|
| 000 | 2026-08-31 | Schema inicial — 7 tabelas, índices e configurações padrão | ☐ |

## Regras

- Nunca `DROP` sem backup verificado.
- Alterações destrutivas em duas etapas: adicionar novo → migrar dados → remover antigo.
- `ALTER TABLE` em tabela grande deve rodar em janela de baixo tráfego.

## Links
- [[Modelo de Dados]]
- [[Backup e Restauração]]
