/* ===== AULA BACK_FASE3 - EXPRESS 03: REDIRECIONAMENTOS =====
 * 
 * Novo conceito: res.redirect()
 * 
 * O que faz?
 * Redireciona o usuário para OUTRA URL
 * 
 * Exemplo real:
 * Se usuario digita /acerca_de, redireciona para /about
 * Útil para manter compatibilidade ou aliases
 */

const express = require('express');
const server = express();

// === INICIAR SERVIDOR ===
server.listen(3000);

// === ROTAS PRINCIPAIS ===

// Home
server.get('/', (req, res) => {
    res.sendFile('./Views/home.html', { root: __dirname });
});

// Serviços
server.get('/servicos', (req, res) => {
    res.sendFile('./Views/servicos.html', { root: __dirname });
});

// Sobre
server.get('/sobre', (req, res) => {
    res.sendFile('./Views/about.html', { root: __dirname });
});

// === NOVO: REDIRECIONAMENTO ===
// Rota /acerca_de redireciona para /about
server.get('/acerca_de', (req, res) => {
    res.redirect('/about');
    // redirect() = redireciona para outra rota
    // O navegador automaticamente segue para /about
});

// NOTA: /about não existe neste código,
// mas você pode criar se quiser!
// Exemplo:
// server.get('/about', (req, res) => {
//     res.sendFile('./Views/about.html', { root: __dirname });
// });

// === ROTA 404 ===
server.use((req, res) => {
    res.status(404).sendFile('./Views/404.html', { root: __dirname });
});

/* ===== POR QUE USAR redirect()? =====
 * 
 * ✅ Compatibilidade:
 *    - Usuarios antigos digitam /acerca_de
 *    - Sistema novo usa /about
 *    - Ambos funcionam sem erro
 * 
 * ✅ URLs Alternativas:
 *    /sobre, /about, /info podem ser aliases
 * 
 * ✅ SEO:
 *    Redirect direto é melhor que 404
 * 
 * === TESTE ===
 * localhost:3000/acerca_de → automático vai para /about
 */