// Slide 10
require('dotenv').config({ quiet: true });

const obrigatorias = ['API_KEY', 'PORT'];

for(const nome of obrigatorias) {
    if(!process.env[nome]) {
        console.error(`Falta ${nome} no .env`);
        process.exit(1);
    }
}

module.exports = {
    porta: Number(process.env.PORT),
    nomeApp: process.env.NOME_APP || 'sistema',
    apiKey: process.env.API_KEY,
};