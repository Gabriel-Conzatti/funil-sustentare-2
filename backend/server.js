// backend/server.js
require('express-async-errors');
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const sequelize = require('./config/database');
const { tratarErro } = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const leadsRoutes = require('./routes/leads');

// Initialize Express
const app = express();

// ============================================================
// MIDDLEWARE DE SEGURANÇA
// ============================================================

// Sem isto, atrás do Nginx todo cliente vira 127.0.0.1 e o rate limit passa a ser global
app.set('trust proxy', 1);

// Helmet - Headers de segurança
app.use(helmet());

// CORS - Cross-Origin Resource Sharing
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || '*',
  credentials: true,
  optionsSuccessStatus: 200
}));

// Rate Limiting - Proteção contra brute force e DDoS
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000, // 15 min
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: 'Muitas requisições de IP, tente novamente mais tarde.',
  standardHeaders: true,
  legacyHeaders: false
});

// Aplicar limiter globalmente
app.use(limiter);

// Limiter mais restritivo para login
const limiterLogin = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // 5 tentativas
  message: 'Muitas tentativas de login. Tente novamente em 15 minutos.',
  skip: (req) => req.method !== 'POST' || !req.path.includes('/login')
});

// ============================================================
// MIDDLEWARE DE PARSING
// ============================================================

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Logging com Morgan
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ============================================================
// ROTAS
// ============================================================

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// API routes
app.use('/api/auth', limiterLogin, authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/leads', leadsRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    erro: 'Rota não encontrada',
    codigo: 'NOT_FOUND',
    path: req.path,
    metodo: req.method
  });
});

// ============================================================
// MIDDLEWARE DE TRATAMENTO DE ERROS
// ============================================================

app.use(tratarErro);

// ============================================================
// INICIALIZAR SERVIDOR
// ============================================================

const PORT = process.env.PORT || 3001;

const iniciarServidor = async () => {
  try {
    // Sincronizar banco de dados com modelos
    console.log('🔄 Sincronizando banco de dados...');
    await sequelize.sync({ alter: false });
    console.log('✓ Banco de dados sincronizado');

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════════╗
║    SUSTENTARE CRM - Backend                 ║
║    🚀 Servidor rodando em porta ${PORT}     ║
║    Ambiente: ${process.env.NODE_ENV}                  ║
║    ${new Date().toLocaleString('pt-BR')}              ║
╚════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n\n📉 Encerrando servidor...');
  await sequelize.close();
  console.log('✓ Conexão com banco de dados fechada');
  process.exit(0);
});

// Iniciar aplicação
iniciarServidor();

module.exports = app;
