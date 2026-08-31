# GUIA RÁPIDO - Sustentare CRM

## 🚀 Quick Start

### 1. Preparação do Banco de Dados

```bash
# No MySQL/Hostinger (via phpMyAdmin ou terminal)
mysql -u root -p < database.sql
```

### 2. Instalar Backend

```bash
cd backend
npm install
cp .env.example .env
# Editar .env com credenciais reais do seu banco
npm run seed  # Popular com dados de teste
npm run dev   # Iniciar em desenvolvimento
```

Servidor rodará em: `http://localhost:3001`

### 3. Instalar Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Editar .env se necessário
npm run dev
```

Frontend rodará em: `http://localhost:5173` ou `http://localhost:3000`

---

## 🔐 Credenciais Padrão (após seed)

### Admin Panel
- **Email**: admin@sustentare.com
- **Senha**: Admin@123456

### Vendedores
- **Email**: camila@sustentare.com / bruno@sustentare.com / larissa@sustentare.com / diego@sustentare.com
- **Senha**: Vendedor@123456

---

## 📊 Estrutura de Diretórios

```
sustentare-crm/
├── database.sql              # Schema do banco (rode no MySQL)
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── server.js             # Aplicação Express
│   ├── config/
│   │   └── database.js       # Conexão Sequelize
│   ├── models/               # Definições de modelos
│   │   ├── index.js
│   │   ├── Usuario.js
│   │   ├── Vendedor.js
│   │   ├── Agendamento.js
│   │   ├── Prospeccao.js
│   │   ├── Configuracao.js
│   │   └── LogAuditoria.js
│   ├── middleware/           # Middlewares
│   │   ├── auth.js          # JWT + RBAC
│   │   ├── validation.js    # Validação de input
│   │   └── errorHandler.js  # Tratamento de erros
│   ├── controllers/          # Lógica de negócio
│   │   ├── authController.js
│   │   ├── adminController.js
│   │   └── leadsController.js
│   ├── routes/               # Endpoints
│   │   ├── auth.js
│   │   ├── admin.js
│   │   └── leads.js
│   ├── scripts/
│   │   └── seed.js           # Popularizar DB
│   └── README.md             # Documentação completa
│
├── frontend/
│   ├── package.json
│   ├── .env.example
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js        # Cliente axios
│   │   ├── components/       # Componentes React
│   │   ├── pages/            # Páginas (Home, Login, Admin, etc)
│   │   └── App.jsx
│   └── vite.config.js
```

---

## 🔒 Proteções Implementadas

✅ **SQL Injection** - Sequelize ORM com prepared statements  
✅ **Brute Force** - Rate limiting (5 tentativas de login por 15 min)  
✅ **XSS** - Input validation + Helmet headers  
✅ **CSRF** - JWT stateless (sem cookies)  
✅ **Password Cracking** - Bcrypt com salt  
✅ **Token Expiry** - JWT com expiração  
✅ **CORS** - Whitelist de origens  
✅ **Audit Log** - Rastreamento completo de alterações  

---

## 📡 Fluxo de Autenticação

```
1. Frontend: POST /api/auth/login {email, senha}
2. Backend: Validar credenciais + hash bcrypt
3. Backend: Gerar JWT token (válido 24h)
4. Frontend: Armazenar token em localStorage
5. Frontend: Adicionar token em todas requisições (Authorization: Bearer {token})
6. Backend: Validar token em middleware de autenticação
```

---

## 👥 Sistema de Roles (RBAC)

### Admin
- Criar/editar/deletar usuários
- Ver todos os dados
- Resetar senhas
- Acessar painel administrativo

### Vendedor
- Criar/editar/deletar seus próprios leads
- Ver apenas seus dados
- Alterar sua própria senha
- Acessar dashboard de vendas

---

## 🔄 Fluxo de Leads

### Agendamentos (com data conhecida)
```
Pronto → Contato → Negociação (Contato → Necessidade → Orçamento) → Ganho/Perdido/Reagendado
```

### Prospecções (sem data fixa)
```
Pronto → Contato → Negociação (Contato → Necessidade → Orçamento) → Ganho/Perdido
```

Reengajamento: Se não houver resposta na etapa de Negociação, marcar como "reengajado" para ativar fluxo de recovery.

---

## 🌐 Variáveis de Ambiente

### Backend (.env)

```
NODE_ENV=development|production
PORT=3001
DB_HOST=localhost
DB_PORT=3306
DB_NAME=sustentare_crm
DB_USER=sustentare_app
DB_PASSWORD=sua_senha

JWT_SECRET=chave_aleatoria_min_32_chars
JWT_EXPIRES_IN=24h
JWT_REFRESH_SECRET=outra_chave_aleatoria
JWT_REFRESH_EXPIRES_IN=7d

CORS_ORIGIN=http://localhost:3000,http://localhost:5173

RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

APP_NAME=Sustentare CRM
APP_URL=http://localhost:3001
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)

```
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=Sustentare CRM
VITE_APP_VERSION=1.0.0
```

---

## 🚀 Deploy

### Hostinger (Linux + cPanel)

1. **Criar banco de dados** via phpMyAdmin
2. **Executar database.sql** no phpMyAdmin
3. **Upload backend** via SFTP/FTP
4. **npm install --production**
5. **PM2 start server.js --env production**
6. **Configurar nginx reverse proxy** para porta 3001
7. **SSL Let's Encrypt** para HTTPS

### Frontend

1. **Build production**: `npm run build`
2. **Upload dist/** via SFTP para public_html
3. **Configurar .htaccess** para SPA (router)

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

## 🐛 Troubleshooting

### Backend não conecta ao banco
```bash
# Verificar credenciais .env
# Verificar se MySQL está rodando
# mysql -u sustentare_app -p sustentare_crm
```

### Token inválido
```javascript
// Frontend: Limpar localStorage
localStorage.removeItem('token');
localStorage.removeItem('usuario');
// Ir para login
```

### CORS error
```bash
# Verificar CORS_ORIGIN no .env backend
# Deve incluir URL do frontend
```

### Rate limit exceeded
```
# Aguardar 15 minutos ou aumentar limite no .env
RATE_LIMIT_WINDOW_MS=1800000
RATE_LIMIT_MAX_REQUESTS=200
```

---

## 📞 Suporte

Para dúvidas sobre:
- **Backend API**: ver `backend/README.md`
- **Segurança**: Implementado conforme OWASP Top 10
- **Banco de dados**: Schema completo em `database.sql`

---

**Desenvolvido para Sustentare Seguros** © 2026
