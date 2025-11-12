import { v4 as uuid4 } from "uuid";

// Modelo de Produto com ID único gerado automaticamente
class Produto {
  constructor(nome, categoria, preco) {
    this.id = uuid4();  // Gera ID único usando UUID v4
    this.nome = nome;
    this.categoria = categoria;
    this.preco = preco;
  }
}

export default Produto;
