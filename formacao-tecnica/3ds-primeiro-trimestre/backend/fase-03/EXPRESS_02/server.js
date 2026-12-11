/* ===== AULA BACK_FASE3 - EXPRESS 02: SERVINDO ARQUIVOS HTML =====
 * 
 * O que mudou?
 * Em vez de send() com texto, agora enviamos ARQUIVOS HTML
 * 
 * Isso permite:
 * ✅ Página bonita com CSS
 * ✅ JavaScript no frontend
 * ✅ Estrutura completa de website
 */

const express = require('express');
const server = express();

// === INICIAR O SERVIDOR ===
server.listen(3000);
// Escuta na porta 3000

// === ROTAS ===
// Agora cada rota retorna um arquivo HTML diferente

// ROTA 1: Home
server.get('/', (req, res) => {
    // res.sendFile() = enviar um arquivo
    // './Views/home.html' = caminho do arquivo
    // { root: __dirname } = raiz do projeto
    res.sendFile('./Views/home.html', { root: __dirname });
    // __dirname = pasta atual do projeto
});

// ROTA 2: Serviços
server.get('/serviços', (req, res) => {
    res.sendFile('./Views/services.html', { root: __dirname });
});

// ROTA 3: Sobre
server.get('/sobre', (req, res) => {
    res.sendFile('./Views/about.html', { root: __dirname });
});

// ROTA 404: Página não encontrada
server.use((req, res) => {
    // Este middleware roda se nenhuma rota acima foi acionada
    res.status(404).sendFile('./Views/404.html', { root: __dirname });
    // Envia a página 404 customizada
});

/* ===== NOVO CONCEITO: ESTRUTURA DE PASTAS =====
 * 
 * Projeto/
 *   ├─ server.js      (este arquivo)
 *   └─ Views/         (pasta com arquivos HTML)
 *      ├─ home.html
 *      ├─ services.html
 *      ├─ about.html
 *      └─ 404.html
 * 
 * === COMO USAR ===
 * 
 * 1. npm install express
 * 2. Crie a pasta Views/
 * 3. Coloque arquivos HTML nela
 * 4. node server.js
 * 5. http://localhost:3000
 */