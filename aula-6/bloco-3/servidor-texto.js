//Slide 10

const http = require('http');

const servidor = http.createServer((req, res) => {
    res.writeHead(200, {
        'content-type': 'text/plain; charset=utf-8',
    });
    res.end('Olá, mundo!');

});
    servidor.listen(3000, () => {
        console.log('Servidor rodando em http://localhost:3000')
    });

    // TESTE no terminal:
    // node .\servidor-texto.js
    // RESPOSTA: 
    // Servidor rodando em http://localhost:3000    