/* ===== AULA BACK_FASE3 - EXPRESS 05: MIDDLEWARE PRONTO (MORGAN) =====
 * 
 * Em vez de CRIAR middleware do zero,
 * podemos USAR middleware já pronto!
 * 
 * MORGAN = middleware que registra requisições HTTP
 * 
 * Informações que registra:
 * - Método HTTP (GET, POST, etc)
 * - Status da resposta (200, 404, etc)
 * - URL que foi acessada
 * - Tempo de resposta
 */

// === IMPORTAR MÓDULOS ===
const express = require('express');
const morgan = require('morgan');
// morgan é um middleware pronto para logging

const server = express();
server.listen(3000);

// === USAR O MIDDLEWARE MORGAN ===
// morgan('formato') = configure morgan com um formato
server.use(morgan('Método=:method | Status=:status | Url=:url'));
// :method = substitui pelo método (GET, POST, etc)
// :status = substitui pelo status (200, 404, etc)
// :url = substitui pela URL acessada
// 
// Resultado no console:
// Método=GET | Status=200 | Url=/
// Método=GET | Status=404 | Url=/qualquer-coisa

// === ROTA ===
server.get('/', (req, res) => {
    res.send('Teste');
});

/* ===== FORMATOS DE MORGAN COMUNS =====
 * 
 * 'combined'  = Formato completo e detalhado
 * 'common'    = Formato padrão Apache
 * 'short'     = Formato curto
 * 'tiny'      = Mínimo
 * ':method :url :status' = Customizado (como neste exemplo)
 * 
 * === INSTALAÇÃO ===
 * npm install morgan
 * 
 * === COMO USAR ===
 * 
 * 1. npm install morgan
 * 2. npm install express
 * 3. node server.js
 * 4. http://localhost:3000
 * 5. Veja o console registrando requisições!
 */