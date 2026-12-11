/* ===== AULA BACK_FASE3 - EXPRESS 01: PRIMEIRO SERVIDOR EXPRESS =====
 * 
 * O que é EXPRESS?
 * Express é um FRAMEWORK (ferramenta) que facilita criar servidores web
 * 
 * Vantagens sobre HTTP puro:
 * ✅ Sintaxe mais simples
 * ✅ Rotas mais fáceis
 * ✅ Mais recursos prontos
 */

// === PASSO 1: IMPORTAR EXPRESS ===
const express = require('express');
// express = função que cria um servidor

// === PASSO 2: CRIAR O SERVIDOR ===
const server = express();
// server = nosso servidor Express criado

// === PASSO 3: DEFINIR ROTAS ===
// Uma ROTA é: URL + Ação

// ROTA 1: Home page
// server.get() = receber pedido GET
// '/' = URL raiz (localhost:3000/)
// (req, res) => {} = função que executa
server.get('/', (req, res) => {
    res.status(200).send("Olá Express");
    // status(200) = OK
    // send() = enviar uma resposta
});

// ROTA 2: Sobre
// '/sobre' = URL com endereço
server.get('/sobre', (req, res) => {
    res.status(200).send({ "name": "Jebao" });
    // send() pode enviar objetos também!
    // Automaticamente converte para JSON
});

// === PASSO 4: ROTA 404 (CATCH-ALL) ===
// server.use() = middleware que roda para TODAS as rotas
// Se nenhuma rota anterior foi acionada, isso executa
server.use((req, res) => {
    res.status(404).send("ERRROOOOOOOO!!!!");
    // 404 = Not Found (não encontrado)
});

// === PASSO 5: INICIAR O SERVIDOR ===
// server.listen() = escutar em uma porta
server.listen(3000);
// Porta 3000 = localhost:3000

/* ===== COMO USAR =====
 * 
 * 1. Terminal: npm install express
 * 2. Terminal: node server.js
 * 3. Navegador: http://localhost:3000
 * 
 * === TESTAR AS ROTAS ===
 * localhost:3000/           → "Olá Express"
 * localhost:3000/sobre      → {"name": "Jebao"}
 * localhost:3000/qualquer   → "ERRROOOOOOOO!!!!"
 */
