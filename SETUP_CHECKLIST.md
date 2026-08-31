# ✅ Checklist de Setup - Sustentare CRM

## 📋 Pré-Setup (Antes de começar)

- [ ] Node.js 18+ instalado (`node --version`)
- [ ] npm 9+ ou yarn (`npm --version`)
- [ ] MySQL 5.7+ instalado e rodando
- [ ] Git instalado (para versionamento)
- [ ] Editor (VS Code, etc)
- [ ] Cliente MySQL (mysql CLI ou phpMyAdmin)

---

## 🎯 Setup Backend

### Fase 1: Preparação

- [ ] Copiar `database.sql` para máquina com MySQL
- [ ] Executar `database.sql` como root:
  ```bash
  mysql -u root -p < database.sql
  ```
- [ ] Criar usuário de aplicação (rodar no MySQL):
  ```sql
  CREATE USER 'sustentare_app'@'localhost' IDENTIFIED BY 'sua_senha_super_forte_aqui_123';
  GRANT ALL PRIVILEGES ON sustentare_crm.* TO 'sustentare_app'@'localhost';
  FLUSH PRIVILEGES;
  ```
- [ ] Verificar criação do banco:
  ```bash
  mysql -u sustentare_app -p sustentare_crm
  SHOW TABLES;  -- Deve listar 7 tabelas
  EXIT;
  ```

### Fase 2: Instalar Backend

- [ ] Navegar para pasta: `cd backend`
- [ ] Instalar dependências: `npm install`
- [ ] Copiar `.env.example` para `.env`: `cp .env.example .env`
- [ ] Editar `.env` com credenciais corretas:
  ```env
  DB_HOST=localhost
  DB_PORT=3306
  DB_NAME=sustentare_crm
  DB_USER=sustentare_app
  DB_PASSWORD=sua_senha_super_forte_aqui_123
  JWT_SECRET=sua_chave_secreta_muito_longa_e_aleatoria_com_32_chars
  CORS_ORIGIN=http://localhost:3000,http://localhost:5173
  ```

### Fase 3: Popular com Dados

- [ ] Rodar seed: `npm run seed`
- [ ] Verificar output:
  ```
  ✓ Admin criado: admin@sustentare.com
  ✓ Vendedor criado: camila@sustentare.com
  (+ 3 outros vendedores)
  ✓ Agendamentos de teste criados
  ✓ Prospecções de teste criadas
  ✓ Configurações globais criadas
  ```

### Fase 4: Testar Backend

- [ ] Iniciar servidor: `npm run dev`
- [ ] Verificar output:
  ```
  ╔════════════════════════════════════════════╗
  ║    SUSTENTARE CRM - Backend                 ║
  ║    🚀 Servidor rodando em porta 3001       ║
  ║    Ambiente: development                   ║
  ╚════════════════════════════════════════════╝
  ```
- [ ] Testar com curl/Postman:
  ```bash
  curl http://localhost:3001/health
  # Deve retornar: {"status":"ok","timestamp":"..."}
  ```
- [ ] Testar login:
  ```bash
  curl -X POST http://localhost:3001/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"admin@sustentare.com","senha":"Admin@123456"}'
  # Deve retornar token JWT
  ```

---

## 🎨 Setup Frontend

### Fase 1: Instalar

- [ ] Navegar para pasta: `cd frontend`
- [ ] Instalar dependências: `npm install`
- [ ] Copiar `.env.example` para `.env`: `cp .env.example .env`
- [ ] Editar `.env`:
  ```env
  VITE_API_URL=http://localhost:3001/api
  VITE_APP_NAME=Sustentare CRM
  ```

### Fase 2: Testar Frontend

- [ ] Iniciar dev server: `npm run dev`
- [ ] Abrir http://localhost:5173 (ou URL mostrada)
- [ ] Verificar se página carrega sem erros
- [ ] Testar login com credenciais padrão:
  - Email: `admin@sustentare.com`
  - Senha: `Admin@123456`

### Fase 3: Verificar Integração

- [ ] Login com sucesso (token salvo em localStorage)
- [ ] Dashboard carrega dados do backend
- [ ] Criar novo agendamento
- [ ] Editar lead existente
- [ ] Deletar lead (com confirmação)
- [ ] Logout funciona

---

## 🐛 Testes e Verificações

### Backend
- [ ] `npm test` (se testes implementados)
- [ ] Health check: GET /health
- [ ] Auth endpoints funcionam
- [ ] CORS configurado
- [ ] Rate limiting ativo
- [ ] Logs de auditoria sendo criados

### Frontend
- [ ] `npm run build` (compilação sem erros)
- [ ] Sem console errors/warnings
- [ ] Responsive em mobile
- [ ] Todas as rotas acessíveis
- [ ] Validação de formulários funciona

### Banco de Dados
- [ ] Dados aparecem em `logs_auditoria` após ações
- [ ] Campos de data estão corretos (vencimento, janela)
- [ ] Relacionamentos funcionam (usuário → agendamentos)

---

## 📱 Setup em Hostinger

### Fase 1: Preparar Servidor

- [ ] SSH acesso ao servidor
- [ ] Node.js 18+ instalado
- [ ] npm/yarn disponível
- [ ] MySQL/MariaDB rodando
- [ ] Domain/subdomain apontando para servidor

### Fase 2: Banco de Dados

- [ ] phpMyAdmin acesso
- [ ] Criar database `sustentare_crm`
- [ ] Importar `database.sql`
- [ ] Criar usuário `sustentare_app` com permissões

### Fase 3: Deploy Backend

- [ ] Clone/upload de `backend/` para `/home/user/sustentare-crm/backend`
- [ ] `npm install --production`
- [ ] Copiar `.env.example` para `.env`
- [ ] Editar `.env` com credenciais Hostinger:
  ```env
  NODE_ENV=production
  DB_HOST=localhost  # ou IP MySQL
  DB_USER=sustentare_app
  DB_PASSWORD=senha_bancometrics
  ```
- [ ] Instalar PM2: `sudo npm install -g pm2`
- [ ] Iniciar: `pm2 start server.js --name sustentare-crm --env production`
- [ ] Verificar: `pm2 status`
- [ ] Logs: `pm2 logs sustentare-crm`

### Fase 4: Nginx/Reverse Proxy

- [ ] Criar config em `/etc/nginx/sites-available/sustentare-crm`:
  ```nginx
  server {
      listen 80;
      server_name api.sustentare.com;
      location / {
          proxy_pass http://localhost:3001;
          proxy_set_header Host $host;
          proxy_set_header X-Real-IP $remote_addr;
          proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
          proxy_set_header X-Forwarded-Proto $scheme;
      }
  }
  ```
- [ ] Enable: `sudo ln -s /etc/nginx/sites-available/sustentare-crm /etc/nginx/sites-enabled/`
- [ ] Test: `sudo nginx -t`
- [ ] Restart: `sudo systemctl restart nginx`

### Fase 5: SSL (HTTPS)

- [ ] Instalar Certbot: `sudo apt-get install certbot python3-certbot-nginx`
- [ ] Gerar certificado: `sudo certbot --nginx -d api.sustentare.com`
- [ ] Auto-renewal: `sudo systemctl enable certbot.timer`
- [ ] Testar HTTPS: https://api.sustentare.com/health

### Fase 6: Deploy Frontend

- [ ] `npm run build` (gera `dist/`)
- [ ] Upload `dist/` para `/home/user/public_html/`
- [ ] Criar `.htaccess` para SPA router
- [ ] Editar `.env` de produção:
  ```env
  VITE_API_URL=https://api.sustentare.com/api
  ```

---

## 🔍 Verificações Finais

- [ ] Backend responde em porta 3001
- [ ] Frontend carrega via domain
- [ ] Login funciona (JWT gerado)
- [ ] Dados persistem no banco
- [ ] Logs de auditoria registrando
- [ ] HTTPS ativo e válido
- [ ] Rate limiting funcionando
- [ ] Backup automático configurado
- [ ] Monitoramento de erros ativo
- [ ] Documentação README atualizada

---

## 🚨 Troubleshooting Rápido

| Problema | Solução |
|----------|---------|
| Conexão banco recusada | Verificar DB_HOST, DB_USER, DB_PASSWORD no .env |
| Token inválido | Limpar localStorage, fazer novo login |
| CORS error | Adicionar URL frontend em CORS_ORIGIN no .env |
| Port 3001 ocupada | `sudo lsof -i :3001` depois `kill -9 <PID>` |
| npm install falha | `rm package-lock.json` depois `npm install` novamente |
| PM2 não inicia | Verificar logs: `pm2 logs sustentare-crm` |
| Nginx not starting | `sudo nginx -t` para ver erro |

---

## 📞 Suporte Técnico

**Documentação disponível em:**
- Backend: `backend/README.md`
- Segurança: `SECURITY.md`
- Quick Start: `QUICK_START.md`
- API: Postman collection (adicionar later)

---

## ✨ Parabéns!

Se chegou até aqui, seu Sustentare CRM está pronto para produção! 🎉

Próximas etapas:
1. Criar usuários reais
2. Configurar regras de negócio específicas
3. Treinar vendedores
4. Monitorar logs e performance
5. Coletar feedback

---

**Desenvolvido para Sustentare Seguros** © 2026
