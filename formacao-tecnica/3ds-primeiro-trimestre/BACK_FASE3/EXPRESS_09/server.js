/* ===== AULA BACK_FASE3 - EXPRESS 09: USANDO MÓDULOS EXTERNOS =====
 * 
 * Conceito: SEPARAÇÃO DE RESPONSABILIDADES
 * 
 * Aqui temos:
 * - server.js → gerencia rotas e servidor
 * - functions.js → funções matemáticas
 * 
 * Cada arquivo com seu PROPÓSITO!
 */

const express = require('express');
const app = express();

// === IMPORTAR FUNÇÕES DE OUTRO ARQUIVO ===
// require('./functions') = carregar o arquivo functions.js
const funcoes = require('./functions');

// === INICIAR SERVIDOR ===
app.listen(3000, () => {
    console.log("✅ Servidor no ar!");
});

// === ROTA 1: Home ===
app.get('/', (req, res) => {
    res.send("Teste com arquivos externos ao servidor");
});

// === ROTA 2: USAR FUNÇÃO EXTERNA ===
// /add/:a/:b = soma dois números
app.get('/add/:a/:b', (req, res) => {
    // Converter parâmetros para número
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);

    // USAR A FUNÇÃO DO ARQUIVO EXTERNO
    const resultado = funcoes.add(a, b);
    // funcoes.add = função que importamos de functions.js

    res.send(`A soma de ${a} e ${b} é igual a ${resultado}`);
    // Exemplos:
    // /add/10/5    → "A soma de 10 e 5 é igual a 15"
    // /add/100/50  → "A soma de 100 e 50 é igual a 150"
});

// === ROTA 3: USAR OUTRA FUNÇÃO EXTERNA ===
// /sub/:a/:b = subtrai dois números
app.get('/sub/:a/:b', (req, res) => {
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);

    const resultado = funcoes.sub(a, b);
    // funcoes.sub = função que importamos de functions.js

    res.send(`A subtração de ${a} e ${b} é igual a ${resultado}`);
    // Exemplos:
    // /sub/20/5    → "A subtração de 20 e 5 é igual a 15"
    // /sub/100/30  → "A subtração de 100 e 30 é igual a 70"
});

/* ===== ESTRUTURA DE ARQUIVOS =====
 * 
 * EXPRESS_09/
 * ├─ server.js       (este arquivo - gerencia rotas)
 * └─ functions.js    (funções matemáticas)
 * 
 * === VANTAGENS DA SEPARAÇÃO ===
 * 
 * ✅ Organização: código separado por responsabilidade
 * ✅ Reutilização: functions.js pode ser usado por outro projeto
 * ✅ Manutenção: fácil encontrar e corrigir erros
 * ✅ Testes: pode testar functions.js isoladamente
 * 
 * === TESTE ===
 * 
 * 1. npm install express
 * 2. node server.js
 * 3. http://localhost:3000/add/5/3
 * 4. http://localhost:3000/sub/20/8
 */