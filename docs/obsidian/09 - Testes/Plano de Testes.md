# Plano de Testes

## Situação atual
Sem suíte automatizada. Validação é manual. Cobrir os fluxos críticos é prioridade do [[Backlog]].

## Fluxos críticos a cobrir

### Autenticação
- [ ] Login com credenciais válidas retorna token
- [ ] Login com senha errada retorna 401 e grava `LOGIN_FALHOU`
- [ ] Usuário `inativo` ou `bloqueado` não autentica
- [ ] Token expirado retorna `TOKEN_EXPIRED`
- [ ] 6ª tentativa de login em 15 min é bloqueada

### Autorização
- [ ] Vendedor recebe 403 em rota de admin
- [ ] Vendedor não lê lead de outro vendedor
- [ ] Vendedor não altera lead de outro vendedor
- [ ] Admin lista leads de qualquer vendedor

### Regras de negócio
- [ ] Janela calculada como `vencimento - 7d` / `vencimento - 5d`
- [ ] Agendamento nasce com status `Pronto`
- [ ] Prospecção rejeita status `Reagendado`
- [ ] Criar vendedor gera perfil de metas

### Segurança
- [ ] `senhaHash` ausente em toda resposta da API
- [ ] Senha fraca é rejeitada na criação
- [ ] Payload com aspas e `;` é tratado como dado literal
- [ ] Origem fora de `CORS_ORIGIN` é bloqueada

### Auditoria
- [ ] Criação, atualização e exclusão geram registro com IP e user-agent
- [ ] Exclusão registra auditoria antes de remover

## Stack sugerida
Jest + Supertest, com banco de teste isolado. Nunca apontar testes para a base de produção.

## Links
- [[Backlog]]
- [[Endpoints]]
