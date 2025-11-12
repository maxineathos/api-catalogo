import produtos from "../database/database.js";
import Produto from "../models/Produto.js";

class ProdutoController {
  // Lista todos os produtos (200 com conteúdo ou 204 vazio)
  listarTodos(req, res) {
    if (produtos.length > 0) {
      return res.status(200).send(produtos); // OK, com conteúdo
    } else {
      return res.status(204).send(); // No Content
    }
  }

  // Busca produto por ID (200 se encontrado, 404 se não)
  buscaPorId(req, res) {
    const { id } = req.params;
    const produtoEncontrado = produtos.find((produto) => produto.id === id);

    if (produtoEncontrado) {
      return res.status(200).json(produtoEncontrado);
    } else {
      return res.status(404).send({ message: "Not Found", status: 404 });
    }
  }

  // Cria novo produto (201 com objeto criado)
  criar(req, res) {
    const { nome, categoria, preco } = req.body;
    const novoProduto = new Produto(nome, categoria, preco);
    produtos.push(novoProduto);
    return res.status(201).json(novoProduto);
  }

  // Atualiza produto por ID (200 se encontrado, 400 se não)
  atualizar(req, res) {
    const { id } = req.params;
    const { nome, categoria, preco } = req.body;

    const indexProdutoEncontrado = produtos.findIndex(
      (produto) => produto.id === id
    );

    if (indexProdutoEncontrado !== -1) {
      produtos[indexProdutoEncontrado] = {
        ...produtos[indexProdutoEncontrado], // mantém campos antigos se algum não for passado
        nome,
        categoria,
        preco,
      };

      return res.status(200).json(produtos[indexProdutoEncontrado]);
    } else {
      return res.status(400).send({ message: "ID Not Found ", status: 404 });
    }
  }

  // Deleta produto por ID (204 se encontrado)
  deletar(req, res) {
    const { id } = req.params;
    const indexProdutoEncontrado = produtos.findIndex(
      (produto) => produto.id === id
    );

    if (indexProdutoEncontrado !== -1) {
      produtos.splice(indexProdutoEncontrado, 1);

      return res.status(204).send(); // Deletado, portanto NO CONTENT
    } else {
      return res.status(400).send({ message: "ID Not Found ", status: 404 });
    }
  }
}

export default new ProdutoController();