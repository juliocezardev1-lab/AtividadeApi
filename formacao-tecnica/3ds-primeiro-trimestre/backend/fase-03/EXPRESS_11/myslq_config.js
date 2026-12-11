// Configure o banco local por variáveis de ambiente antes de iniciar o exemplo.
module.exports = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'user_bd_tasks',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'nodejs_tasks'
};
