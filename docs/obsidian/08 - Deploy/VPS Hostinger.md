# VPS Hostinger

## Deploy inicial

```bash
ssh usuario@ip-da-vps

curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2

git clone <repo> ~/sustentare-crm
cd ~/sustentare-crm/backend
npm ci --omit=dev
cp .env.example .env
nano .env          # preencher credenciais direto no servidor
```

> Credenciais são digitadas **no servidor**. Nunca trafegam por chat, issue ou commit.

## Banco

Criar database e usuário pelo painel Hostinger ou phpMyAdmin, depois importar:

```bash
mysql -u sustentare_app -p sustentare_crm < ~/sustentare-crm/database.sql
```

Não rodar `npm run seed` em produção — o seed usa `sync({ force: true })` e **apaga todas as tabelas**.

## Processo

```bash
pm2 start server.js --name sustentare-crm --env production
pm2 startup
pm2 save
```

## Atualização

```bash
cd ~/sustentare-crm
git pull origin main
cd backend && npm ci --omit=dev
pm2 restart sustentare-crm
```

## Frontend

```bash
cd frontend && npm run build
# publicar dist/ em public_html/
```

`.htaccess` para rotas da SPA:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## Checklist pós-deploy

- [ ] `GET /health` responde
- [ ] Login retorna token
- [ ] HTTPS válido
- [ ] `CORS_ORIGIN` aponta para o domínio real
- [ ] Senha do admin do seed trocada
- [ ] Backup agendado

## Links
- [[Nginx]]
- [[Backup e Restauração]]
- [[Infraestrutura e Docker]]
