# Nginx

## Reverse proxy

`/etc/nginx/sites-available/sustentare-crm`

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

```bash
sudo ln -s /etc/nginx/sites-available/sustentare-crm /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## SSL

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d api.sustentare.com
sudo systemctl enable certbot.timer
```

## IP real do cliente

Com proxy à frente, o rate limit e a auditoria precisam do IP verdadeiro. Habilitar no Express:

```js
app.set('trust proxy', 1);
```

Sem isso, `req.ip` retorna `127.0.0.1` para todos e o rate limit passa a valer para o servidor inteiro em vez de por cliente.

## Links
- [[VPS Hostinger]]
- [[Backlog]]
