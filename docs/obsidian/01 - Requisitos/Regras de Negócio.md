# Regras de Negócio

## RN-01 — Janela de compra
Para agendamentos:

```
janelaFim    = vencimento - 5 dias
janelaInicio = vencimento - 7 dias
```

A janela representa o período de maior propensão à decisão. Leads dentro da janela têm prioridade na fila do vendedor.

## RN-02 — Status válidos

**Agendamento:** `Pronto`, `Contato`, `Negociação`, `Ganho`, `Perdido`, `Reagendado`
**Prospecção:** `Pronto`, `Contato`, `Negociação`, `Ganho`, `Perdido`

## RN-03 — Subetapas de negociação
Aplicáveis somente quando `status = Negociação`: `Contato` → `Necessidade` → `Orçamento`.

## RN-04 — Reengajamento
Lead sem resposta durante a negociação é marcado como `reengajado`, ativando fluxo de recuperação.

## RN-05 — Modelos de meta

| Modelo | Cálculo |
|---|---|
| `premio` | Faixas de prêmio acumulado com bônus fixo por faixa e percentual acima da faixa 3 |
| `vendas` | Valor por venda conforme faixa de quantidade atingida no mês |

## RN-06 — Criação de usuário
Somente admin cria usuários. Não há registro público. Vendedor criado recebe perfil de metas com o modelo `premio` por padrão.

## RN-07 — Imutabilidade de identidade
`email` e `role` não podem ser alterados após a criação — mudança de papel exige novo cadastro. Evita escalonamento de privilégio por edição.

## RN-08 — Exclusão
Excluir usuário remove seus leads em cascata. O registro de auditoria é gravado **antes** da exclusão.

## Links
- [[Modelo de Dados]]
- [[Requisitos Funcionais]]
