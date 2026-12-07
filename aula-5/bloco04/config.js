require('dotenv').config();

function verificarVariavel(nome) {
  const valor = process.env[nome];

  if (!valor) {
    console.warn(`Aviso: variável ${nome} não encontrada!`);
    return undefined;
  }

  return valor;
}

module.exports = {
  API_KEY: verificarVariavel('API_KEY'),
  PORT: verificarVariavel('PORT'),
  NOME_APP: verificarVariavel('NOME_APP')
};