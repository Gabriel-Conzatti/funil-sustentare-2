# ADR-002 — Sequelize ORM como barreira contra SQL injection

**Data:** 2026-08-31
**Status:** Aceita

## Contexto
O sistema manipula dados de clientes (nome, CPF, telefone). Injeção de SQL representaria vazamento de base inteira e é a principal ameaça a uma API CRUD exposta.

## Decisão
Todo acesso ao banco passa por Sequelize. `sequelize.query()` com interpolação de string é **proibido** no projeto.

## Consequências

**Positivas**
- Parametrização automática — a superfície de injeção deixa de existir por construção, não por disciplina do desenvolvedor.
- Validações e hooks centralizados no model (ex.: hash de senha).
- Associações declarativas em vez de JOINs manuais.

**Negativas**
- Perda de controle fino sobre queries complexas.
- Overhead de abstração em relatórios agregados.

## Exceção
Se uma query analítica exigir SQL cru, usar obrigatoriamente `replacements` ou `bind`, nunca template string:

```js
sequelize.query('SELECT * FROM leads WHERE cidade = :cidade', {
  replacements: { cidade }
});
```

## Links
- [[Requisitos Não Funcionais]]
