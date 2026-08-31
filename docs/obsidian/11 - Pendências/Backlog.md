# Backlog

## Prioridade alta

- [x] **`trust proxy` no Express** — resolvido em 2026-08-31.
- [x] **Guarda de produção no seed** — resolvido em 2026-08-31.
- [x] **Frontend integrado à API** — login, rotas protegidas e CRUD consumindo o backend. Resolvido em 2026-08-31.
- [ ] **Suíte de testes** dos fluxos críticos de [[Plano de Testes]].
- [ ] **Vite dev-server (esbuild)** — 2 vulnerabilidades só de desenvolvimento; fix exige Vite 7+ (major). Produção está com 0. Avaliar upgrade coordenado de Vite + plugin-react.
- [ ] **Trocar credenciais do seed** antes de qualquer exposição pública.
- [ ] **Backup automatizado** na VPS conforme [[Backup e Restauração]].

## Prioridade média

- [ ] Refresh token + cookie `httpOnly`, substituindo `localStorage` — ver [[ADR-001 - Autenticação JWT stateless]].
- [ ] Endpoint de leitura da tabela `configuracoes` para o frontend consumir cidades, seguradoras e produtos.
- [ ] Painel de auditoria para o admin consultar `logs_auditoria`.
- [ ] Cálculo de metas e bônus no backend (hoje as faixas estão persistidas, mas não há endpoint de apuração).
- [ ] Dashboard de conversão por etapa do funil.
- [ ] Importação de leads em massa via CSV.

## Prioridade baixa

- [ ] Integração WhatsApp Business Cloud API — webhook e confirmações automáticas. **Só após a VPS estar estável.**
- [ ] Notificação de leads entrando na janela de compra.
- [ ] Exportação de relatórios.
- [ ] CI no GitHub Actions rodando lint e testes no PR.
- [ ] Containerização, se surgir segunda aplicação no host — ver [[Docker]].

## Links
- [[Problemas Conhecidos]]
- [[Plano de Testes]]
