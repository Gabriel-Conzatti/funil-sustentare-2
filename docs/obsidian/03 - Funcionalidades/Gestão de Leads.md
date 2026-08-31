# Gestão de Leads

**Papel:** vendedor e admin
**Rotas:** `/api/leads/agendamentos` e `/api/leads/prospeccoes` — ver [[Endpoints]]

## Agendamentos

Lead com vencimento de apólice conhecido. Na criação o backend deriva a janela de compra:

```
janelaFim    = vencimento - 5 dias
janelaInicio = vencimento - 7 dias
```

O lead nasce em `Pronto`. Campos editáveis depois: `nome`, `status`, `subEtapa`, `seguradora`, `observacoes`, `reengajado`, `ultimoContato`.

## Prospecções

Lead aberto, sem data. Traz `grupo` (campanha) e `indicadoPor` (origem da indicação). Não possui status `Reagendado` — sem data de vencimento, reagendar não tem significado.

## Isolamento

O controller filtra por `req.usuarioId` automaticamente. Admin pode passar `usuarioId` na query para inspecionar a carteira de um vendedor específico. Em `GET`, `PUT` e `DELETE` por id, a posse é verificada antes de qualquer operação — 403 se o lead pertence a outro vendedor.

## Filtros de listagem

`pagina` · `limite` (máx. 100) · `status` · `origem` · `cidade` · `usuarioId` (admin)

## Auditoria gerada
`CRIAR_AGENDAMENTO` · `ATUALIZAR_AGENDAMENTO` · `DELETAR_AGENDAMENTO` e equivalentes para prospecção, com `valoresAntigos` e `valoresNovos` nas atualizações.

## Links
- [[Regras de Negócio]]
- [[Modelo de Dados]]
