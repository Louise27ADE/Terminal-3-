/** PM2 — lancer depuis la racine du projet : pm2 start deploy/ecosystem.config.cjs */
module.exports = {
  apps: [
    {
      name: 'stacktrio',
      cwd: '/var/www/stacktrio',
      script: 'server/index.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
    },
  ],
}
