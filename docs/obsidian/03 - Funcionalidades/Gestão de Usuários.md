# Gestão de Usuários

**Papel:** admin
**Rotas:** `/api/admin/usuarios` — ver [[Endpoints]]

## Comportamento

Não existe auto-cadastro. Toda conta nasce pelo painel administrativo.

### Criação
Admin informa nome, e-mail, senha e papel. A senha é validada contra a política (8+ caracteres, maiúscula, número, especial) e persistida como hash bcrypt. Se o papel for `vendedor`, o perfil de metas é criado na mesma operação, com modelo `premio` por padrão.

### Atualização
Somente `nome`, `status` e `cor` são editáveis. `email` e `role` são imutáveis — permitir troca de papel via `PUT` seria um caminho de escalonamento de privilégio. Mudança de papel exige novo cadastro.

### Status
`ativo` autentica. `inativo` e `bloqueado` são rejeitados no login, preservando o histórico de leads do usuário.

### Reset de senha
Admin define nova senha diretamente. A ação é auditada como `RESETAR_SENHA`.

### Exclusão
Remove o usuário e seus leads em cascata. A auditoria é gravada antes da remoção, preservando o rastro.

## Auditoria gerada
`CRIAR_USUARIO` · `ATUALIZAR_USUARIO` · `RESETAR_SENHA` · `DELETAR_USUARIO`

## Links
- [[Regras de Negócio]]
- [[Requisitos Funcionais]]
