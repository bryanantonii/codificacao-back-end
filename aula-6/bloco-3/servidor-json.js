//Slide 11

const http = require('http');

const servidor = http.createServer((req, res) => {
    res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
    });
    res.end(JSON.stringify({
        mensagem: 'Sucesso!',
    }));
});

servidor.listen(3000, () =>  {
    console.log('Servidor JSON rodando em http://localhost:3000');
});

//Teste no terminal:
// node .\servidor-json.js
//RESPOSTA:
//Servidor JSON rodando em http://localhost:3000