/* ===== AULA BACK_FASE3 - EXPRESS 07: API COM DADOS (REST API BÁSICA) =====
 * 
 * O que é uma API?
 * API = Application Programming Interface
 * É um serviço que fornece DADOS estruturados
 * 
 * REST = padrão de como organizar APIs
 * 
 * Nesta aula:
 * ✅ Array de dados
 * ✅ Buscar dados específicos
 * ✅ Filtrar por ID
 * ✅ Tratamento de erros (404)
 */

const express = require('express');
const app = express();

app.listen(3000, () => {
    console.log('✅ Servidor no ar - API de Clientes');
});

// === DADOS (normalmente viriam de banco de dados) ===
const cliente = [
    { id: 1, nome: 'Jebao', fone: '123', email: 'jebao@email' },
    { id: 2, nome: 'Jebasso', fone: '456', email: 'jebasso@email' },
    { id: 3, nome: 'Jeba', fone: '789', email: 'jeba@email' },
    { id: 4, nome: 'Jebagg', fone: '101', email: 'jeba.gg@email' },
    { id: 5, nome: 'cleiton', fone: '111', email: 'Aloko@email' },
    { id: 6, nome: 'breinjela', fone: '222', email: 'beringelinha@email' }
];

// === ROTA 1: Home da API ===
app.get('/', (req, res) => {
    res.send("Seja bem vindo à nossa API de Clientes");
});

// === ROTA 2: TOTAL DE CLIENTES ===
// cliente.length = quantidade de elementos no array
app.get('/total_cliente', (req, res) => {
    res.send('Total de clientes da bodega: ' + cliente.length);
    // Resultado: "Total de clientes da bodega: 6"
});

// === ROTA 3: CLIENTE ESPECÍFICO POR ID ===
// Busca um cliente pelo ID
app.get('/cliente/:id', (req, res) => {
    // find() = procura no array o PRIMEIRO elemento que atende condição
    // c => c.id === parseInt(req.params.id)
    // Significa: procura cliente onde id iguala o parâmetro
    const clienteEncontrado = cliente.find(c => c.id === parseInt(req.params.id));

    // Se não encontrou
    if (!clienteEncontrado) {
        res.status(404).send("❌ Cliente não encontrado!!");
        // 404 = Not Found
    }
    // Se encontrou
    else {
        res.send(`✅ O cliente é: ${clienteEncontrado.nome}, telefone: ${clienteEncontrado.fone}, email: ${clienteEncontrado.email}`);
    }
});

/* ===== TESTE =====
 * 
 * Depois de rodar: node server.js
 * 
 * Teste as URLs:
 * ✅ http://localhost:3000/
 * ✅ http://localhost:3000/total_cliente
 * ✅ http://localhost:3000/cliente/1        → Jebao
 * ✅ http://localhost:3000/cliente/3        → Jeba
 * ✅ http://localhost:3000/cliente/99       → Erro 404
 * 
 * === CONCEITO IMPORTANTE ===
 * 
 * Array.find(condição) = procura um elemento
 * Retorna o PRIMEIRO que atende a condição
 * Se não achar, retorna undefined
 * 
 * Exemplo:
 * cliente.find(c => c.nome === 'Jebao')
 * Resultado: { id: 1, nome: 'Jebao', fone: '123', email: 'jebao@email' }
 */