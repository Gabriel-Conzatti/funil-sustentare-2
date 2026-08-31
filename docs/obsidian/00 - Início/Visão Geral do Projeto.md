# Visão Geral do Projeto

## O que é

**Sustentare CRM** — sistema de gestão comercial para corretora de seguros. Controla o ciclo de vida de leads de duas naturezas distintas e acompanha metas de vendedores.

## Problema que resolve

A corretora perdia renovações por não abordar o cliente na **janela de compra** (período em que o cliente está efetivamente decidindo). O CRM calcula essa janela automaticamente e prioriza a fila do vendedor.

## Dois tipos de lead

| Tipo | Característica | Janela |
|---|---|---|
| **Agendamento** | Tem data de vencimento de apólice conhecida | `janelaInicio = vencimento - 7d`, `janelaFim = vencimento - 5d` |
| **Prospecção** | Lead aberto, sem data definida | Não aplicável |

## Papéis

- **Admin** — cria usuários, reseta senhas, vê todos os dados, acessa estatísticas.
- **Vendedor** — opera apenas os próprios leads, altera a própria senha.

> Não existe auto-cadastro. Criação de usuário é **exclusivamente interna**, pelo painel admin.

## Funil

```
Pronto → Contato → Negociação → Ganho / Perdido / Reagendado
                       ↓
        subetapas: Contato → Necessidade → Orçamento
```

Prospecções não possuem status `Reagendado`.

## Links

- [[Arquitetura Geral]]
- [[Requisitos Funcionais]]
- [[Regras de Negócio]]
- [[Backlog]]
