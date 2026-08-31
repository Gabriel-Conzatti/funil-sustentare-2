# Arquitetura Geral

## Diagrama

```mermaid
flowchart LR
    U[Navegador] -->|HTTPS| N[Nginx]
    N -->|proxy :3001| A[API Express]
    A --> S[(MySQL)]
    A --> L[logs_auditoria]
    subgraph VPS Hostinger
        N
        A
        S
    end
```

## Camadas do backend

```
routes/       define endpoints e encadeia middlewares
middleware/   auth (JWT + RBAC), validation, errorHandler
controllers/  regra de negócio e auditoria
models/       Sequelize — schema, hooks, associações
config/       conexão do banco
```

Fluxo de uma requisição:

```
request → helmet → cors → rateLimit → json → route
        → autenticar → verificarPapel → validator
        → controller → model → MySQL
        → response | tratarErro
```

## Decisões estruturais

- **Stateless**: autenticação por JWT, sem sessão em servidor. Escala horizontalmente sem store compartilhado.
- **ORM obrigatório**: Sequelize elimina a superfície de SQL injection por construção.
- **Auditoria fora do domínio**: `logs_auditoria` é append-only, independente das tabelas de negócio.
- **Separação Usuario / Vendedor**: identidade e autenticação separadas do perfil comercial e metas.

## Links
- [[Backend]]
- [[Frontend]]
- [[Banco de Dados]]
- [[Infraestrutura e Docker]]
