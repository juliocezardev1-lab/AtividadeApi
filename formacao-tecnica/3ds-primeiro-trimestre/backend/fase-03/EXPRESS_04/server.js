/* ===== AULA BACK_FASE3 - EXPRESS 04: MIDDLEWARE =====
 * 
 * O que é MIDDLEWARE?
 * Um middleware é uma FUNÇÃO que roda ANTES de uma rota
 * 
 * Analogia:
 * Pense em um PORTEIRO que:
 * - Vê TODOS que chegam
 * - Faz algo (registra, valida, etc)
 * - Deixa passar para a próxima etapa
 * 
 * Padrão:
 * Cliente → Middleware → Rota → Resposta
 */

const express = require('express');
const server = express();

server.listen(3000);

// === MIDDLEWARE 1: Teste de Acesso Prévio ===
// server.use() = define um middleware
// Executa para TODAS as requisições
server.use((req, res, next) => {
    // req = requisição do cliente
    // res = resposta para o cliente
    // next = função para continuar para o próximo middleware/rota

    console.log('Teste de acesso prévio');
    // Isto é executado TODA VEZ que alguém acessa

    next(); // IMPORTANTE: Deixa passar para o próximo
    // Se não chamar next(), a requisição fica presa aqui!
});

// === MIDDLEWARE 2: Adicionar Timestamp ===
// Adiciona a hora da requisição ao objeto req
server.use((req, res, next) => {
    req.requestTime = Date.now();
    // Date.now() = tempo atual em milissegundos
    // Guardamos na requisição para usar depois

    next(); // Deixa passar
});

// === ROTA: Home ===
server.get('/', (req, res) => {
    res.send('<h1>Teste de entrada 2</h1>');

    // Agora podemos usar o requestTime que guardamos!
    console.log(req.requestTime);
    // Exemplo resultado: (00) 90000-0000124
});

/* ===== ORDEM DE EXECUÇÃO =====
 * 
 * 1. Cliente faz requisição
 * 2. Middleware 1 executa → console.log()
 * 3. Middleware 1 chama next()
 * 4. Middleware 2 executa → adiciona requestTime
 * 5. Middleware 2 chama next()
 * 6. Rota GET / executa
 * 7. Resposta enviada ao cliente
 * 
 * === POR QUÊ USAR MIDDLEWARE? ===
 * 
 * ✅ Autenticação (verificar se está logado)
 * ✅ Logging (registrar requisições)
 * ✅ Validação (verificar dados)
 * ✅ CORS (controle de acesso)
 * ✅ Compressão (reduzir tamanho)
 */