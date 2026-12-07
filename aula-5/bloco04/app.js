const config = require('./config');

console.log(`${config.NOME_APP || 'Aplicação'} no ar!`);

if (config.API_KEY) {
  const chave = config.API_KEY;
  const chaveMascarada =
    chave.slice(0, 4) + '****';

  console.log(`Chave: ${chaveMascarada}`);
}

console.log(`Porta: ${config.PORT || 'não definida'}`);