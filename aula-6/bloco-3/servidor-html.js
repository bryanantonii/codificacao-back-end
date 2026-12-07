//Slide 11

const http = require('http');

const servidor = http.createServer((req, res) => {
    res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
    });
    res.end('<h1>Olá, Para o teste!!!</h1>');
});

servidor.listen(3000, () => {
    console.log('Servidor HTML rodando em http://localhost:3000');
});

// TESTE no terminal:
// node .\servidor-html.js
// RESPOSTA:
// Servidor HTML rodando em http://localhost:3000