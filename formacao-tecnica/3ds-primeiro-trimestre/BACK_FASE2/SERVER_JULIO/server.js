/* ===== AULA BACK_FASE2 - SERVIDOR WEB COM NODE.JS =====
 * 
 * Um SERVIDOR é um programa que:
 * 1. Recebe pedidos (http://localhost:2000/home)
 * 2. Processa o pedido
 * 3. Devolve uma resposta
 * 
 * Padrão REQUEST-RESPONSE:
 * Cliente → Servidor (req)
 * Servidor → Cliente (res)
 */

// === IMPORTAR MÓDULOS ===
const http = require('http');     // Criar servidor
const fs = require('fs');         // Ler arquivos

// === CONFIGURAÇÃO DO SERVIDOR ===
let port = 2000;                  // Porta (endereço do servidor)
let host = 'localhost';           // Host (computer local)

// === CRIAR O SERVIDOR ===
// http.createServer() = criar um servidor
// (req, res) => {} = função que roda a cada pedido
const server = http.createServer((req, res) => {

    // === CONFIGURAR RESPOSTA ===
    // Content-Type = tipo de conteúdo que estou enviando
    res.setHeader('Content-Type', 'text/html');

    // === ROTA BÁSICA: Determinar qual arquivo enviar ===
    // req.url = qual URL o cliente pediu
    // Exemplos: '/', '/home', '/servicos'

    let html_page = '';
    switch (req.url) {
        case ('/'):                    // Se digitou: localhost:2000/
            html_page = 'home.html'
            res.statusCode = 200;      // 200 = OK
            break;

        case ('/home'):                // Se digitou: localhost:2000/home
            html_page = 'home.html'
            res.statusCode = 200;
            break;

        case ('/servicos'):            // Se digitou: localhost:2000/servicos
            html_page = 'servicos.html'
            res.statusCode = 200;
            break;

        case ('/equipamentos'):        // Se digitou: localhost:2000/equipamentos
            html_page = 'equipamentos.html'
            res.statusCode = 200;
            break;

        case ('/contatos'):            // Se digitou: localhost:2000/contatos
            html_page = 'contatos.html'
            res.statusCode = 200;
            break;

        default:                       // Se digitou algo que não existe
            html_page = '404.html'
            res.statusCode = 404;      // 404 = Não encontrado
            break;
    }

    // === LER O ARQUIVO E ENVIAR ===
    // fs.readFile = ler arquivo de forma assíncrona
    fs.readFile('./HTML/' + html_page, (err, data) => {
        if (err) {
            // Se teve erro na leitura
            console.log('❌ Erro ao ler arquivo');
            res.statusCode = 404;
            res.end();                 // Termina a resposta
        }
        else {
            // Se conseguiu ler o arquivo
            res.write(data);           // Escreve o conteúdo
            res.end();                 // Termina a resposta
        }
    });
});

// === INICIAR O SERVIDOR ===
// server.listen = começar a escutar pedidos
// (port, host) = em qual porta/endereço
server.listen(port, host, () => {
    console.log(`✅ Servidor rodando em http://${host}:${port}`);
    console.log('TAMO ONLINE!!!!');
});

/* ===== COMO USAR =====
 * 
 * 1. Terminal: node server.js
 * 2. Navegador: http://localhost:2000
 * 3. Veja o servidor respondendo!
 * 
 * === ROTAS DISPONÍVEIS ===
 * localhost:2000/           → home.html
 * localhost:2000/home       → home.html
 * localhost:2000/servicos   → servicos.html
 * localhost:2000/equipamentos → equipamentos.html
 * localhost:2000/contatos   → contatos.html
 * localhost:2000/qualquer-coisa → 404.html
 */
