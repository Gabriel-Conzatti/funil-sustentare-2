# Backup e Restauração

## Backup manual

```bash
mysqldump -u sustentare_app -p \
  --single-transaction --routines --triggers \
  sustentare_crm | gzip > backup-$(date +%F).sql.gz
```

`--single-transaction` evita travar as tabelas durante o dump em InnoDB.

## Backup automático

`crontab -e`

```cron
0 3 * * * /home/usuario/scripts/backup-db.sh >> /home/usuario/logs/backup.log 2>&1
```

`~/scripts/backup-db.sh`

```bash
#!/bin/bash
set -euo pipefail
DEST=~/backups
mkdir -p "$DEST"
mysqldump --defaults-extra-file=~/.my.cnf \
  --single-transaction --routines --triggers sustentare_crm \
  | gzip > "$DEST/sustentare-$(date +%F).sql.gz"
find "$DEST" -name '*.sql.gz' -mtime +30 -delete
```

Credenciais ficam em `~/.my.cnf` com permissão `600` — não passam por linha de comando, que é visível em `ps`.

## Restauração

```bash
gunzip < backup-2026-08-31.sql.gz | mysql -u sustentare_app -p sustentare_crm
```

## Regras

- Backup antes de **toda** migration.
- Backup restaurado em base de teste pelo menos uma vez por mês — backup não testado não é backup.
- `backups/` está no `.gitignore`. Dump contém dados pessoais de clientes e nunca vai para o repositório.
- Cópia off-site além da VPS.

## Links
- [[Migrations]]
- [[VPS Hostinger]]
