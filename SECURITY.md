# 🔒 Guia de Segurança - Sustentare CRM

## Implementações de Segurança

### 1. SQL Injection Prevention

**Implementado via:**
- Sequelize ORM com prepared statements
- Validação de input com express-validator
- Parametrized queries automáticas

**Exemplo seguro:**
```javascript
// ❌ NUNCA fazer isso:
const user = await Usuario.findOne({ where: { email: `'${email}'` } });

// ✅ FAZER assim:
const user = await Usuario.findOne({ where: { email } });
// Sequelize converte automaticamente para:
// SELECT * FROM usuarios WHERE email = ? [email]
```

### 2. Password Security

**Bcryptjs com 10 salt rounds**
```javascript
// Hashing automático antes de salvar
const salt = await bcrypt.genSalt(10);
senhaHash = await bcrypt.hash(senha, salt);
// Tempo aproximado: 100-200ms por hash
```

**Requisitos de senha:**
- Mínimo 8 caracteres
- Pelo menos 1 letra maiúscula
- Pelo menos 1 número
- Pelo menos 1 caractere especial (!@#$%^&*)

### 3. JWT Authentication

**Tokens com expiração**
```javascript
const token = jwt.sign(
  { id, email, role },
  JWT_SECRET,
  { expiresIn: '24h' }
);
```

**Verificação em middleware:**
```javascript
const decoded = jwt.verify(token, JWT_SECRET);
// Lança erro se:
// - Token expirado
// - Assinatura inválida
// - Formato incorreto
```

### 4. Rate Limiting

**Global:** 100 requisições por 15 minutos  
**Login:** 5 tentativas por 15 minutos

```javascript
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Muitas requisições...'
});

const limiterLogin = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5
});
```

### 5. CORS Protection

**Whitelist de origens permitidas**
```javascript
cors({
  origin: ['http://localhost:3000', 'https://app.sustentare.com'],
  credentials: true
})
```

### 6. Helmet Headers

**Security headers automáticos:**
- Content-Security-Policy
- X-Frame-Options
- X-Content-Type-Options
- Strict-Transport-Security
- e mais...

```bash
npm install helmet
app.use(helmet());
```

### 7. HTTPS (TLS/SSL)

**Em produção, SEMPRE usar HTTPS**

```nginx
# Nginx config
server {
    listen 443 ssl http2;
    ssl_certificate /etc/letsencrypt/live/api.sustentare.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.sustentare.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
}
```

### 8. Input Validation

**Express-validator em todas as rotas**
```javascript
const validarCriacaoUsuario = [
  body('nome')
    .trim()
    .notEmpty().withMessage('Nome é obrigatório')
    .isLength({ min: 2, max: 255 }).withMessage('Comprimento inválido'),
  body('email')
    .trim()
    .isEmail().withMessage('Email inválido')
    .toLowerCase(),
  body('senha')
    .isLength({ min: 8 }).withMessage('Mínimo 8 caracteres')
    .matches(/[A-Z]/).withMessage('Deve conter maiúscula')
    .matches(/[0-9]/).withMessage('Deve conter número')
    .matches(/[!@#$%^&*]/).withMessage('Deve conter caractere especial')
];
```

### 9. Role-Based Access Control (RBAC)

**Dois níveis de acesso:**

```javascript
// Admin only
router.delete('/usuarios/:id', autenticar, verificarAdmin, controller);

// Vendedor or Admin
router.get('/leads', autenticar, verificarVendedor, controller);

// Verificação de propriedade
if (req.usuario.role === 'admin') {
  // Ver tudo
} else if (req.usuario.id === resourceOwner) {
  // Ver apenas seus dados
} else {
  return res.status(403).json({ erro: 'Acesso negado' });
}
```

### 10. Audit Logging

**Registrar TODAS as ações sensíveis**

```javascript
await LogAuditoria.create({
  usuarioId: req.usuarioId,
  acao: 'LOGIN',
  tabela: 'usuarios',
  registroId: usuario.id,
  ipAddress: req.ip,
  userAgent: req.get('user-agent'),
  valoresNovos: { email }
});
```

**Query logs:**
```sql
-- Ver logins de um usuário
SELECT * FROM logs_auditoria 
WHERE acao = 'LOGIN' AND usuario_id = 1
ORDER BY criado_em DESC;

-- Ver deletions
SELECT * FROM logs_auditoria 
WHERE acao = 'DELETAR_USUARIO'
ORDER BY criado_em DESC;
```

---

## 🚨 Checklist de Segurança

- [ ] `.env` NÃO está versionado (em .gitignore)
- [ ] JWT_SECRET tem pelo menos 32 caracteres aleatórios
- [ ] Banco de dados tem usuário com permissões limitadas
- [ ] HTTPS ativo em produção
- [ ] CORS configurado apenas com domínios permitidos
- [ ] Rate limiting ativo
- [ ] Senhas de teste alteradas em produção
- [ ] Logs de auditoria sendo revisados regularmente
- [ ] Backups automáticos do banco de dados
- [ ] Monitoramento de erros (Sentry, New Relic, etc)

---

## 🔑 Gerenciamento de Secrets

### Chaves Secretas Fortes

Gerar chaves aleatórias seguras:

```bash
# Linux/Mac
openssl rand -base64 32

# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Online (usar com cuidado!)
# https://generate-random.org/
```

### Armazenamento Seguro

```
❌ NUNCA:
- Commit de .env no git
- Chaves em comments/strings
- URLs de banco público
- Senhas padrão em produção

✅ SEMPRE:
- Usar .env.example com placeholders
- Secrets em variáveis de ambiente
- Senhas únicas por ambiente
- Rotação periódica de chaves
```

---

## 🔄 Atualização de Dependências

Manter pacotes atualizados é crítico para segurança:

```bash
# Verificar vulnerabilidades
npm audit

# Corrigir automaticamente
npm audit fix

# Forçar atualização
npm update

# Verificar outdated
npm outdated
```

---

## 📝 Monitoramento

### Logs a Monitorar

```javascript
// Tentativas de login falhadas
SELECT * FROM logs_auditoria 
WHERE acao = 'LOGIN_FALHOU' 
AND criado_em > DATE_SUB(NOW(), INTERVAL 1 DAY);

// Usuários deletados
SELECT * FROM logs_auditoria 
WHERE acao = 'DELETAR_USUARIO';

// Acessos a dados sensíveis
SELECT * FROM logs_auditoria 
WHERE acao LIKE '%ADMIN%' OR acao LIKE '%DELETE%';
```

### Alertas Recomendados

- [ ] 3+ login failed na mesma conta em 5 minutos
- [ ] IP alternado rapidamente (possível compromisso)
- [ ] Deleção de usuário fora do horário comercial
- [ ] Requisições anormalmente altas (DDoS)
- [ ] Erros 500 em picos (ataque?)

---

## 🛡️ Resposta a Incidentes

### Se senha comprometida:
1. Notificar usuário
2. Forçar reset de senha
3. Invalidar tokens existentes
4. Auditar último acesso
5. Verificar logs_auditoria

### Se token roubado:
1. Reduzir JWT_EXPIRES_IN
2. Implementar token refresh
3. Fazer logout forçado
4. Auditar atividades

### Se banco comprometido:
1. Realizar backup imediato
2. Restaurar snapshot seguro
3. Alterar senha banco de dados
4. Re-deploy da aplicação
5. Auditar logs de acesso MySQL

---

## 📚 Referências OWASP

Implementações baseadas em:
- **OWASP Top 10** - 10 vulnerabilidades web mais comuns
- **OWASP API Security** - Top 10 vulnerabilidades de API
- **CWE/SANS Top 25** - Erros mais perigosos

Links:
- https://owasp.org/www-project-top-ten/
- https://owasp.org/www-project-api-security/
- https://cwe.mitre.org/top25/

---

**Segurança é responsabilidade contínua!** 🔒

Revisar e atualizar regularmente.
