# Requisitos Não Funcionais

## Segurança
- Senhas com bcrypt, salt rounds = 10.
- Política de senha: mínimo 8 caracteres, 1 maiúscula, 1 número, 1 especial.
- Proteção contra SQL injection via ORM parametrizado — **queries cruas são proibidas**.
- Rate limit global: 100 req / 15 min. Login: 5 tentativas / 15 min.
- Headers de segurança via Helmet.
- CORS restrito a origens declaradas em `CORS_ORIGIN`.
- HTTPS obrigatório em produção.
- Segredos apenas em `.env`, nunca versionados.

## Performance
- Índices em `usuarioId`, `status`, `vencimento`, `origem` e datas de janela.
- Paginação obrigatória em listagens (limite máximo 100).
- Pool de conexões Sequelize: máx. 5.

## Disponibilidade
- Processo gerenciado por PM2 com restart automático.
- Nginx como reverse proxy.
- Backup diário do banco.

## Observabilidade
- Logs HTTP via Morgan (`combined` em produção).
- Trilha de auditoria persistida em `logs_auditoria`.
- Health check em `GET /health`.

## Compatibilidade
- Node.js 18+.
- MySQL 5.7+ (compatível com MariaDB da Hostinger).

## Links
- [[Requisitos Funcionais]]
- [[VPS Hostinger]]
