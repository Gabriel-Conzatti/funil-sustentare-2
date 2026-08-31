# Modelo de Dados

```mermaid
erDiagram
    usuarios ||--o| vendedores : "perfil"
    usuarios ||--o{ agendamentos : "possui"
    usuarios ||--o{ prospeccoes : "possui"
    usuarios ||--o{ logs_auditoria : "gera"
```

## usuarios
Identidade e autenticação.

`id` · `nome` · `email` (único) · `senha_hash` · `role` (`admin` \| `vendedor`) · `status` (`ativo` \| `inativo` \| `bloqueado`) · `cor` · `ultimo_acesso`

## vendedores
Perfil comercial, 1:1 com `usuarios`.

`usuario_id` (FK) · `meta_modelo` (`premio` \| `vendas`) · `meta_premio_1/2/3` · `bonus_premio_1/2` · `bonus_pct` · `meta_faixas` (JSON) · `premio_no_mes` · `vendas_no_mes` · `contatos_meta` (8) · `janela_meta` (3)

## agendamentos
Lead com vencimento de apólice conhecido.

`usuario_id` (FK) · `nome` · `telefone` · `cidade` · `placa` · `modelo` · `origem` · `produto` · `seguradora` · `vencimento` · `janela_inicio` · `janela_fim` · `status` · `sub_etapa` · `reengajado` · `ultimo_contato` · `observacoes`

Índices: `usuario_id`, `status`, `vencimento`, `origem`, `janela_inicio`, `janela_fim`.

## prospeccoes
Lead aberto. Difere de `agendamentos` por não ter vencimento/janela e possuir `grupo` e `indicado_por`.

## configuracoes
Chave-valor JSON: `cidades`, `seguradoras`, `produtos`, `motivos_perda`. Permite alterar domínios sem deploy.

## logs_auditoria
Append-only.

`usuario_id` · `acao` · `tabela` · `registro_id` · `valores_antigos` (JSON) · `valores_novos` (JSON) · `ip_address` · `user_agent` · `criado_em`

Índices: `usuario_id`, `acao`, `criado_em`.

## Links
- [[Regras de Negócio]]
- [[Migrations]]
