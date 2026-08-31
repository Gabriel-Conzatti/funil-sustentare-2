# Infraestrutura e Docker

## Topologia atual (VPS Hostinger)

Execução direta com PM2 — sem containers nesta fase.

```
Internet → Nginx (443/80) → PM2 → Node (localhost:3001) → MySQL (localhost:3306)
```

Frontend servido como build estático em `public_html/`.

## Por que ainda não há Docker

A VPS hospeda uma única aplicação e o MySQL é gerenciado pela Hostinger. Containerizar agora adicionaria custo operacional sem ganho. Reavaliar quando houver: segunda aplicação no mesmo host, necessidade de paridade dev/prod estrita, ou CI com testes de integração.

## PM2

```bash
pm2 start server.js --name sustentare-crm --env production
pm2 startup
pm2 save
pm2 logs sustentare-crm
```

## Links
- [[VPS Hostinger]]
- [[Nginx]]
- [[Docker]]
