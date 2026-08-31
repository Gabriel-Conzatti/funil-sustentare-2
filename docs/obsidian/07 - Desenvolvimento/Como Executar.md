# Como Executar

## Pré-requisitos
Node.js 18+ · MySQL 5.7+ · Git

## Banco

```bash
mysql -u root -p < database.sql
```

```sql
CREATE USER 'sustentare_app'@'localhost' IDENTIFIED BY '<senha>';
GRANT ALL PRIVILEGES ON sustentare_crm.* TO 'sustentare_app'@'localhost';
FLUSH PRIVILEGES;
```

## Backend

```bash
cd backend
npm install
cp .env.example .env      # preencher DB_* e JWT_SECRET
npm run seed              # dados de teste — nunca rodar em produção
npm run dev
```

API em `http://localhost:3001`. Verificar com `GET /health`.

## Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Gerar JWT_SECRET

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Credenciais do seed

`admin@sustentare.com` / `Admin@123456` — **trocar antes de qualquer exposição pública.**

## Links
- [[Ambiente de Desenvolvimento]]
- [[VPS Hostinger]]
