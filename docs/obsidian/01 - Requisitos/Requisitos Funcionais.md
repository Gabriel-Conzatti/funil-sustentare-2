# Requisitos Funcionais

## RF-01 — Autenticação
- Login por e-mail e senha.
- Emissão de JWT com expiração configurável (padrão 24h).
- Logout registrado em auditoria.
- Alteração de senha própria mediante senha atual.

## RF-02 — Gestão de usuários (Admin)
- Listar usuários com paginação e filtros por `role` e `status`.
- Criar usuário informando nome, e-mail, senha e papel.
- Ao criar vendedor, gerar automaticamente o perfil de metas.
- Atualizar nome, status e cor. **E-mail e papel são imutáveis.**
- Resetar senha de qualquer usuário.
- Excluir usuário (cascata nos leads vinculados).
- Consultar estatísticas agregadas.

## RF-03 — Agendamentos
- CRUD completo.
- Cálculo automático da janela de compra na criação.
- Filtros por status, origem, cidade e vendedor.
- Marcação de reengajamento e registro de último contato.

## RF-04 — Prospecções
- CRUD completo.
- Agrupamento por campanha (`grupo`) e rastreio de indicação (`indicadoPor`).

## RF-05 — Isolamento de dados
- Vendedor acessa somente registros de `usuarioId` igual ao seu.
- Admin acessa todos, podendo filtrar por vendedor.

## RF-06 — Auditoria
- Toda ação sensível gera registro com autor, IP, user-agent e valores antes/depois.

## Links
- [[Regras de Negócio]]
- [[Endpoints]]
