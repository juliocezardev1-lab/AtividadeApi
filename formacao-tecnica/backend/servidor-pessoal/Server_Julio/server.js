const express = require('express');
const path = require('path');
const server = express();

// Servir arquivos estáticos (IMG, CSS, etc)
server.use(express.static(path.join(__dirname)));
server.use('/IMG', express.static(path.join(__dirname, 'IMG')));

server.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
    console.log('Aqui é um site sobre mim pra curiosidades...');
});

server.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
});

server.get('/', (req, res) => {
    res.sendFile('./Views/home.html', { root: __dirname });
});

server.get('/home', (req, res) => {
    res.sendFile('./Views/home.html', { root: __dirname });
});

server.get('/julio', (req, res) => {
    res.sendFile('./Views/julio.html', { root: __dirname });
});

server.use((req, res) => {
    res.status(404).sendFile('Views/404.html', { root: __dirname });
});