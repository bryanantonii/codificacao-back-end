import http from 'node:http';
import handler from './api/livro-do-dia.js';

const servidor = http.createServer((req, res) => {
    if (req.url === '/api/livro-do-dia') {

        res.status = function (codigo) {
            res.statusCode = codigo;
            return res;
        };

        res.json = function (dados) {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(dados));
        };

        handler(req, res);

    } else {
        res.statusCode = 404;
        res.end('Rota nao encontrada');
    }
});

servidor.listen(3001, () => {
    console.log('Servidor rodando na porta 3001');
});