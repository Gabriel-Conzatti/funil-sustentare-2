// Configuracao do PM2 para producao.
// Uso (dentro de backend/):  pm2 start ecosystem.config.js
module.exports = {
  apps: [
    {
      name: 'sustentare-crm',
      script: 'server.js',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production'
      }
    }
  ]
};
