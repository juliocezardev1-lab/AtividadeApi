/* ===== AULA BACK_FASE3 - EXPRESS 08: PARÂMETROS COM SEPARADORES =====
 * 
 * Novo conceito: Usar CARACTERES como separadores na URL
 * 
 * Em vez de: /ola/nome/empresa
 * Você pode: /ola/nome-empresa  (com hífen)
 *            /ola/nome.empresa  (com ponto)
 * 
 * Vantagem: URLs mais legíveis e bonitas!
 */

const express = require('express');
const app = express();

app.listen(3000, () => {
    console.log('✅ Servidor no ar');
});

// === ROTA 1: Home ===
app.get('/', (req, res) => {
    res.send('Teste com parâmetros e separadores');
});

// === ROTA 2: SEPARADOR COM HÍFEN (-) ===
// /distancia/:pontoA-:pontoB
// Isso significa:
// URL: /distancia/10-5
// pontoA = 10, pontoB = 5
app.get('/distancia/:pontoA-:pontoB', (req, res) => {
    const pontoA = parseInt(req.params.pontoA);
    const pontoB = parseInt(req.params.pontoB);
    const distancia = Math.abs(pontoA - pontoB);
    // Math.abs() = valor absoluto (sempre positivo)

    res.send(`A distância entre ${pontoA} e ${pontoB}, é de ${distancia}`);
    // Exemplos:
    // /distancia/10-3  → "A distância entre 10 e 3, é de 7"
    // /distancia/100-20 → "A distância entre 100 e 20, é de 80"
});

// === ROTA 3: SEPARADOR COM PONTO (.) ===
// /distancia/:pontoA.:pontoB
// Isso significa:
// URL: /distancia/10.5
// pontoA = 10, pontoB = 5
app.get('/distancia/:pontoA.:pontoB', (req, res) => {
    const pontoA = parseInt(req.params.pontoA);
    const pontoB = parseInt(req.params.pontoB);
    const distancia = Math.abs(pontoA - pontoB);

    res.send(`A distância entre ${pontoA} e ${pontoB}, é de ${distancia}`);
    // Exemplos:
    // /distancia/50.20 → "A distância entre 50 e 20, é de 30"
    // /distancia/15.10 → "A distância entre 15 e 10, é de 5"
});

// === ROTA 4: MULTIPLICAÇÃO COM SEPARADOR ===
app.get('/produto/:pA/:pB', (req, res) => {
    const pA = parseInt(req.params.pA);
    const pB = parseInt(req.params.pB);
    const produto = pA * pB;

    res.send(`A multiplicação entre ${pA} e ${pB}, é de ${produto}`);
    // Exemplos:
    // /produto/5/3   → "A multiplicação entre 5 e 3, é de 15"
    // /produto/10/20 → "A multiplicação entre 10 e 20, é de 200"
});

/* ===== TESTE =====
 * 
 * Depois de rodar: node server.js
 * 
 * Teste as URLs:
 * ✅ http://localhost:3000/
 * ✅ http://localhost:3000/distancia/100-25   (com hífen)
 * ✅ http://localhost:3000/distancia/100.25   (com ponto)
 * ✅ http://localhost:3000/produto/7/8
 * 
 * === SEPARADORES COMUNS ===
 * 
 * Hífen (-)     : /user-123
 * Ponto (.)     : /version.2.1
 * Barra (/)     : /categoria/produto (padrão)
 * Underscore(_) : /user_name
 * 
 * === QUANDO USAR CADA UM? ===
 * 
 * / = Estrutura hierárquica (categoria/item)
 * - = Separador legível (código-nome)
 * . = Versão ou pares (version.1, coordinate.x.y)
 * _ = Nome com espaço (primeiro_nome)
 */