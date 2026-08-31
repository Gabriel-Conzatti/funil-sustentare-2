# Sustentare CRM - Backend

Backend seguro para o CRM de seguros Sustentare com autenticação JWT, proteção contra SQL injection, CSRF, XSS e rate limiting.

## 🚀 Tecnologias

- **Node.js** + **Express.js** - Framework web
- **MySQL** + **Sequelize ORM** - Banco de dados relacional
- **JWT** - Autenticação stateless
- **bcryptjs** - Hash seguro de senhas
- **Helmet.js** - Headers de segurança
- **CORS** - Cross-Origin Resource Sharing
- **Rate Limiting** - Proteção contra brute force
- **Morgan** - Logging HTTP
- **express-validator** - Validação de dados

## 📋 Pré-requisitos

- Node.js 18+
- MySQL 5.7+
- npm ou yarn

## 🔧 Instalação

### 1. Clonar e Instalar Dependências

```bash
cd backend
npm install
```

### 2. Configurar Variáveis de Ambiente

Copiar `.env.example` para `.env` e editar com suas credenciais:

```bash
cp .env.example .env
```

```env
# Banco de dados
DB_HOST=localhost
DB_PORT=3306
DB_NAME=sustentare_crm
DB_USER=sustentare_app
DB_PASSWORD=sua_senha_forte

# JWT (usar strings aleatórias fortes!)
JWT_SECRET=sua_chave_secreta_super_longa_e_aleatoria
JWT_EXPIRES_IN=24h
JWT_REFRESH_SECRET=outra_chave_diferente
JWT_REFRESH_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:3000,http://localhost:5173

# Ambiente
NODE_ENV=development
PORT=3001
```

### 3. Criar Banco de Dados

```bash
# Executar como root no MySQL
mysql -u root -p < ../database.sql

# Criar usuário de aplicação
CREATE USER 'sustentare_app'@'localhost' IDENTIFIED BY 'sua_senha_forte_aqui';
GRANT ALL PRIVILEGES ON sustentare_crm.* TO 'sustentare_app'@'localhost';
FLUSH PRIVILEGES;
```

### 4. Popular com Dados de Teste

```bash
npm run seed
```

Isso criará:
- 1 admin: `admin@sustentare.com` / `Admin@123456`
- 4 vendedores: `{camila,bruno,larissa,diego}@sustentare.com` / `Vendedor@123456`
- Dados de exemplo (agendamentos, prospecções)

## ▶️ Executar

### Desenvolvimento
```bash
npm run dev
```

### Produção
```bash
NODE_ENV=production npm start
```

## 📚 Endpoints da API

### Autenticação (`/api/auth`)

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "usuario@sustentare.com",
  "senha": "Senha@123456"
}

Resposta:
{
  "mensagem": "Login realizado com sucesso",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "usuario": { ... },
  "expiresIn": "24h"
}
```

#### Logout
```http
POST /api/auth/logout
Authorization: Bearer {token}
```

#### Obter Perfil
```http
GET /api/auth/perfil
Authorization: Bearer {token}
```

#### Alterar Senha
```http
POST /api/auth/alterar-senha
Authorization: Bearer {token}
Content-Type: application/json

{
  "senhaAtual": "Senha@123456",
  "novaSenha": "NovaSenha@123456"
}
```

---

### Admin (`/api/admin`) - Requer role: admin

#### Listar Usuários
```http
GET /api/admin/usuarios?pagina=1&limite=20&role=vendedor&status=ativo
Authorization: Bearer {token}
```

#### Criar Usuário
```http
POST /api/admin/usuarios
Authorization: Bearer {token}
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@sustentare.com",
  "senha": "Senha@123456",
  "role": "vendedor"
}
```

#### Obter Usuário
```http
GET /api/admin/usuarios/:id
Authorization: Bearer {token}
```

#### Atualizar Usuário
```http
PUT /api/admin/usuarios/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "nome": "João Silva Atualizado",
  "status": "inativo",
  "cor": "#FF0000"
}
```

#### Resetar Senha
```http
POST /api/admin/usuarios/:id/resetar-senha
Authorization: Bearer {token}
Content-Type: application/json

{
  "novaSenha": "NovaSenha@123456"
}
```

#### Deletar Usuário
```http
DELETE /api/admin/usuarios/:id
Authorization: Bearer {token}
```

#### Estatísticas
```http
GET /api/admin/estatisticas
Authorization: Bearer {token}
```

---

### Leads - Agendamentos (`/api/leads/agendamentos`)

#### Listar
```http
GET /api/leads/agendamentos?pagina=1&limite=20&status=Pronto&origem=Placas
Authorization: Bearer {token}
```

#### Criar
```http
POST /api/leads/agendamentos
Authorization: Bearer {token}
Content-Type: application/json

{
  "nome": "Cliente Nome",
  "telefone": "51 99123456",
  "cidade": "Triunfo",
  "placa": "ABC1234",
  "modelo": "Onix",
  "origem": "Placas",
  "vencimento": "2026-09-30",
  "produto": "Automóvel",
  "seguradora": "Porto Seguro",
  "email": "cliente@email.com",
  "cpf": "123.456.789-00",
  "observacoes": "Observações aqui"
}
```

#### Obter
```http
GET /api/leads/agendamentos/:id
Authorization: Bearer {token}
```

#### Atualizar
```http
PUT /api/leads/agendamentos/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "Negociação",
  "subEtapa": "Necessidade",
  "seguradora": "Tokio Marine",
  "observacoes": "Atualizado",
  "reengajado": false,
  "ultimoContato": "2026-08-31T10:30:00"
}
```

#### Deletar
```http
DELETE /api/leads/agendamentos/:id
Authorization: Bearer {token}
```

---

### Leads - Prospecções (`/api/leads/prospeccoes`)

Mesmos padrões que agendamentos:
- `GET /api/leads/prospeccoes` (listar)
- `POST /api/leads/prospeccoes` (criar)
- `GET /api/leads/prospeccoes/:id` (obter)
- `PUT /api/leads/prospeccoes/:id` (atualizar)
- `DELETE /api/leads/prospeccoes/:id` (deletar)

## 🔒 Segurança

### Implementado:

1. **SQL Injection Prevention**
   - Sequelize ORM com prepared statements
   - Validação de entrada com express-validator

2. **Password Security**
   - Bcrypt com salt rounds=10
   - Requisitos mínimos: 8 caracteres, maiúscula, número, caractere especial

3. **JWT Authentication**
   - Tokens com expiração configurável
   - Verificação em middleware

4. **CORS Protection**
   - Whitelist de origens configurável

5. **Rate Limiting**
   - 100 requisições por 15 minutos (global)
   - 5 tentativas de login por 15 minutos

6. **HTTP Headers**
   - Helmet.js para headers de segurança

7. **Audit Logging**
   - Log de todas as ações em `logs_auditoria`
   - IP, User-Agent, valores antigos/novos

8. **Input Validation**
   - Email, telefone, data, enum validation
   - Sanitização automática

## 📊 Estrutura do Banco de Dados

### Tabelas Principais:

- **usuarios** - Admin e vendedores
- **vendedores** - Perfil de vendedor com metas
- **agendamentos** - Leads com data de vencimento
- **prospeccoes** - Leads sem data fixa
- **configuracoes** - Dados globais (cidades, seguradoras, produtos)
- **logs_auditoria** - Rastreamento de alterações

## 🐛 Tratamento de Erros

Todos os erros retornam JSON estruturado:

```json
{
  "erro": "Descrição do erro",
  "codigo": "CODIGO_ERRO",
  "detalhes": "..." // Apenas em desenvolvimento
}
```

Códigos comuns:
- `NO_TOKEN` - Token não fornecido
- `INVALID_TOKEN` - Token inválido
- `TOKEN_EXPIRED` - Token expirado
- `FORBIDDEN` - Acesso negado
- `INVALID_CREDENTIALS` - Email/senha incorretos
- `EMAIL_DUPLICATE` - Email já cadastrado
- `USER_NOT_FOUND` - Usuário não encontrado

## 🚀 Deploy no Hostinger

### 1. Preparar Servidor

```bash
# SSH no servidor
ssh seu_usuario@seu_ip

# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Instalar PM2 (process manager)
sudo npm install -g pm2

# Instalar MySQL Client
sudo apt-get install -y mysql-client
```

### 2. Clonar Repositório

```bash
git clone seu_repositorio /home/seu_usuario/sustentare-crm
cd /home/seu_usuario/sustentare-crm/backend
```

### 3. Instalar Dependências

```bash
npm install --production
cp .env.example .env
# Editar .env com credenciais reais
```

### 4. Criar Banco de Dados

Conectar no phpMyAdmin ou MySQL CLI do Hostinger:
```sql
CREATE DATABASE sustentare_crm;
CREATE USER 'sustentare_app'@'localhost' IDENTIFIED BY 'senha_super_forte';
GRANT ALL PRIVILEGES ON sustentare_crm.* TO 'sustentare_app'@'localhost';
FLUSH PRIVILEGES;
```

Executar schema:
```bash
mysql -u sustentare_app -p sustentare_crm < database.sql
```

### 5. Iniciar com PM2

```bash
pm2 start server.js --name sustentare-crm --env production
pm2 startup
pm2 save
```

### 6. Configurar Nginx (Reverse Proxy)

```nginx
server {
    listen 80;
    server_name api.sustentare.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 7. Certificado SSL (Let's Encrypt)

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d api.sustentare.com
```

## 📝 Licença

MIT

---

**Desenvolvido para Sustentare Seguros** © 2026
