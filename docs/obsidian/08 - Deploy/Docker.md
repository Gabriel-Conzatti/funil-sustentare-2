# Docker

**Status:** não adotado nesta fase. Ver [[Infraestrutura e Docker]] para a justificativa.

## Referência para adoção futura

`backend/Dockerfile`

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3001
USER node
CMD ["node", "server.js"]
```

`docker-compose.yml`

```yaml
services:
  api:
    build: ./backend
    ports: ["3001:3001"]
    env_file: ./backend/.env
    depends_on: [db]
    restart: unless-stopped

  db:
    image: mysql:8
    environment:
      MYSQL_DATABASE: sustentare_crm
    volumes:
      - dbdata:/var/lib/mysql
      - ./database.sql:/docker-entrypoint-initdb.d/init.sql:ro
    restart: unless-stopped

volumes:
  dbdata:
```

## Cuidados

- `env_file` referencia `.env` — o arquivo continua fora do Git.
- Senha do MySQL via secret ou variável de ambiente do host, nunca no compose versionado.
- `USER node` evita rodar o processo como root no container.

## Links
- [[Infraestrutura e Docker]]
