# Padrões de Código

## Idioma
Domínio, nomes de variáveis, funções e mensagens de erro em **português**. Termos técnicos consagrados permanecem em inglês (`token`, `middleware`, `hash`).

## Backend

- Controllers exportam funções nomeadas, uma responsabilidade cada.
- Toda rota que altera dados grava auditoria no controller, não no middleware.
- Erros de negócio usam `ErroHTTP` com `statusCode` e `codigo`; nunca `throw` de string.
- Validação de entrada acontece em `middleware/validation.js`, nunca dentro do controller.
- Nada de `sequelize.query` com interpolação — ver [[ADR-002 - Sequelize como barreira anti-SQL-injection]].

## Nomenclatura

| Contexto | Convenção |
|---|---|
| Colunas do banco | `snake_case` |
| Atributos do model | `camelCase` |
| Arquivos de model | `PascalCase.js` |
| Demais arquivos | `camelCase.js` |
| Branches | `tipo/descricao-curta` |

## Comentários
Comentar apenas o que o código não revela — motivo de uma decisão, restrição externa, cálculo não óbvio. Não descrever o que a linha seguinte faz.

## Commits
Conventional Commits. Escopo opcional entre parênteses.

```
feat(leads): calcula janela de compra na criação de agendamento
fix(auth): corrige expiração não validada em token renovado
docs(vault): documenta modelo de dados
```

## Links
- [[Backend]]
- [[Arquitetura Geral]]
