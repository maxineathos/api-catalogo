# API Catálogo (Produtos)

Uma API REST construída do zero aplicando conceitos de servidor Node.js e arquitetura de Rotas, Controladores e Modelos (POO) para implementar um CRUD completo em memória.

## 📋 Sobre o Projeto

Este projeto é um exercício prático de desenvolvimento de APIs RESTful com Express.js, implementando:
- Servidor Node.js com Express
- Arquitetura MVC (Models, Views/Routes, Controllers)
- CRUD completo (Create, Read, Update, Delete)
- Armazenamento em memória
- Boas práticas de estrutura e organização

## 🚀 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web para Node.js
- **uuid** - Geração de IDs únicos
- **ES Modules** - Sintaxe moderna de import/export

## 📁 Estrutura do Projeto

```
api-catalogo/
├── src/
│   ├── app.js                      # Configuração e inicialização do servidor
│   ├── controllers/
│   │   └── ProdutoController.js    # Lógica de negócio do CRUD
│   ├── models/
│   │   └── Produto.js              # Modelo/classe Produto
│   ├── routes/
│   │   └── produtoRoutes.js        # Definição das rotas
│   └── database/
│       └── database.js             # Array em memória com produtos
├── package.json
└── README.md
```

## 🔧 Instalação e Execução

1. **Clone o repositório:**
   ```bash
   git clone <seu-repositorio>
   cd api-catalogo
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor em modo desenvolvimento:**
   ```bash
   npm run dev
   ```

O servidor rodará em `http://localhost:3000/`

## 📚 Endpoints da API

### Rota Raiz
- **GET** `/` - Retorna mensagem de boas-vindas

### Produtos
| Método | Rota | Descrição | Status HTTP |
|--------|------|-----------|------------|
| GET | `/produtos` | Lista todos os produtos | 200 ou 204 |
| GET | `/produtos/:id` | Busca um produto por ID | 200 ou 404 |
| POST | `/produtos` | Cria um novo produto | 201 |
| PUT | `/produtos/:id` | Atualiza um produto | 200 ou 404 |
| DELETE | `/produtos/:id` | Deleta um produto | 204 ou 404 |

## 🏗️ Arquitetura

### Model (src/models/Produto.js)
Define a classe Produto com os seguintes atributos:
- `id` - ID único gerado automaticamente (UUID v4)
- `nome` - Nome do produto
- `categoria` - Categoria do produto
- `preco` - Preço do produto

### Controller (src/controllers/ProdutoController.js)
Implementa a lógica de negócio com os 5 métodos CRUD:
- `listarTodos()` - Retorna todos os produtos
- `buscaPorId()` - Retorna um produto específico por ID
- `criar()` - Cria um novo produto
- `atualizar()` - Atualiza um produto existente
- `deletar()` - Remove um produto do array

### Routes (src/routes/produtoRoutes.js)
Define os endpoints e mapeia cada rota para o método correspondente no controller

### Database (src/database/database.js)
Array em memória que armazena os produtos durante a execução

## ⚙️ Scripts Disponíveis

```bash
# Inicia o servidor em modo desenvolvimento com reload automático
npm run dev

# Inicia o servidor normalmente
node src/app.js
```

## 💾 Observações

**Armazenamento em Memória**: Os dados são armazenados apenas em memória. Ao reiniciar o servidor, todos os produtos são perdidos. Para persistência em produção, utilize um banco de dados como MongoDB, PostgreSQL ou MySQL.

## 🎯 Conceitos Abordados

Este projeto prática os seguintes conceitos:
- ✅ Criação de servidor Node.js com Express
- ✅ Arquitetura MVC
- ✅ CRUD completo
- ✅ Rotas e Middleware
- ✅ Programação Orientada a Objetos (POO)
- ✅ HTTP Status Codes
- ✅ Importação/Exportação de módulos (ES Modules)
- ✅ Estrutura profissional de projeto

## 📝 Licença

Este projeto é para fins educacionais.

---

**Desenvolvido como exercício prático de desenvolvimento de APIs RESTful com Express.js.**
