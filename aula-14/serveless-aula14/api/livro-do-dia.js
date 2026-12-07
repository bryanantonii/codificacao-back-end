//slide 7 e 12

const livros = ['Dom Casmurro', 'O cortiço', 'Vidas Secas'];

export default function handler(req, res) {
    const hoje = new Date().getDate();
    const livro = livros[hoje % livros.length];
    res.status(200).json({livro, dia: hoje});

}

// cole no terminal
// node -e "import('./api/livro-do-dia.js').then(m => m.default({},
// {status(c){console.log('Status:', c); return this;}, json(d){console.log(d);}} ))"