/* ===== AULA BACK_FASE3 - EXPRESS 06: PARÂMETROS NA URL =====
 * 
 * Novo conceito: PARÂMETROS DINÂMICOS
 * 
 * URL estática: /sobre (sempre igual)
 * URL dinâmica: /ola/:nome (muda conforme parâmetro)
 * 
 * :nome = marcador que pode receber qualquer valor
 * Acessível via req.params.nome
 */

const express = require('express');
const app = express();

app.listen(3000, () => {
    console.log('✅ Servidor em execução em http://localhost:3000');
});

// === ROTA 1: Home ===
app.get('/', (req, res) => {
    res.send("Olá mundo cruel da Programação");
});

// === ROTA 2: UM PARÂMETRO ===
// :nome = parâmetro dinâmico
// /ola/joao → req.params.nome = "joao"
// /ola/maria → req.params.nome = "maria"
app.get('/ola/:nome', (req, res) => {
    res.send('Olá ' + req.params.nome);
    // Exemplos:
    // /ola/joao       → "Olá joao"
    // /ola/maria      → "Olá maria"
    // /ola/fulano     → "Olá fulano"
});

// === ROTA 3: DOIS PARÂMETROS ===
// /ola/:nome/:empresa
app.get('/ola/:nome/:empresa', (req, res) => {
    res.send('Olá ' + req.params.nome + ' da ' + req.params.empresa);
    // Exemplos:
    // /ola/joao/google       → "Olá joao da google"
    // /ola/maria/microsoft   → "Olá maria da microsoft"
});

// === ROTA 4: CÁLCULO COM PARÂMETROS ===
// Soma dois números passados na URL
app.get('/soma/:a/:b', (req, res) => {
    // parseInt() = converter string para número
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);
    const resultado = a + b;

    res.send('Resultado: ' + resultado);
    // Exemplos:
    // /soma/10/20     → "Resultado: 30"
    // /soma/100/50    → "Resultado: 150"
});

/* ===== TESTE =====
 * 
 * Depois de rodar: node server.js
 * 
 * Teste as URLs:
 * ✅ http://localhost:3000/
 * ✅ http://localhost:3000/ola/joao
 * ✅ http://localhost:3000/ola/maria/google
 * ✅ http://localhost:3000/soma/5/3
 */