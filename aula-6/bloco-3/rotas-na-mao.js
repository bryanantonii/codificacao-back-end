//Slide 12

const http = require('http');

const servidor = http.createServer((req, res) => {
    if(req.url === '/status') {
        res.writeHead(200, {'content-type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify({servidor: 'online'}));
    }else{
        res.writeHead(404, {'content-type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify({erro: 'Página não encontrada'}));
    }
});

servidor.listen(3000, () => {
    console.log('Servidor de rotas rodando! Teste http://localhost:3000/status e http://localhost:3000/abc');
});

// TESTE no terminal:
// node rotas-na-mao.js 
// RESPOSTA:
// Servidor de rotas rodando! Teste http://localhost:3000/status e http://localhost:3000/abc