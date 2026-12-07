import { execFileSync } from 'node:child_process';

const sites = [
    {
        nome: 'Local (funcao)',
        url: 'http://localhost:3001/api/livro-do-dia'
    },
    {
        nome: 'API Nest',
        url: 'http://localhost:3000/'
    },
    {
        nome: 'Site externo',
        url: 'https://www.google.com'
    }
];

for (const site of sites) {
    let total = 0;
    let sucessos = 0;

    console.log('\n' + site.nome);

    for (let i = 1; i <= 3; i++) {
        try {
            const resultado = execFileSync('curl', [
                '-fsS',
                '--max-time', '10',
                '-o', process.platform === 'win32' ? 'NUL' : '/dev/null',
                '-w', '%{time_starttransfer}',
                site.url
            ], { encoding: 'utf8' });

            const tempo = Number(resultado.trim());

            total += tempo;
            sucessos++;

            console.log(`Teste ${i}: ${tempo.toFixed(3)} s`);

        } catch {
            console.log(`Teste ${i}: erro de conexao ou HTTP`);
        }
    }

    if (sucessos > 0) {
        console.log(`Media: ${(total / sucessos).toFixed(3)} s`);
    }
}