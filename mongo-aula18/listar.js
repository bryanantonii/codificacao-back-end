const dns = require("dns");

// Configura servidores DNS alternativos
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

async function listarProdutos() {
  try {
    // Estabelece a conexão com o MongoDB
    await client.connect();

    console.log("Conectado ao MongoDB!");

    // Seleciona o banco de dados
    const db = client.db("loja");

    // Seleciona a coleção
    const produtos = db.collection("produtos");

    // Insere um novo produto
    const resultado = await produtos.insertOne({
      nome: "Notebook",
      preco: 3500,
      categoria: "Informática"
    });

    console.log("Produto inserido:", resultado.insertedId);

    // Busca todos os produtos cadastrados
    const lista = await produtos.find({}).toArray();

    // Exibe os produtos no terminal
    console.log("Produtos cadastrados:");
    console.log(lista);

  } catch (erro) {
    console.error("Erro ao executar:", erro);
  } finally {
    // Encerra a conexão com o banco
    await client.close();
  }
}

// Executa a função
listarProdutos();