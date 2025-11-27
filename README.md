# 📦 Catalogo de Produtos API

API simples em **Node.js + Express + Sequelize + SQLite** para gerenciar  
**Categorias** e **Produtos** com relacionamento **1:N (uma categoria tem vários produtos)**.

---

## ✅ Tecnologias
- Node.js
- Express
- Sequelize ORM
- SQLite
- Nodemon
- dotenv

---

## ⚙️ Como usar

### 1. Clone o repositório
```bash
git clone https://github.com/maxineathos/api-catalogo.git
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Crie um arquivo .env (opcional)
Crie na raiz:
```env
PORT=3000
```

### 4. Rodar a aplicação
```bash
npm run dev
```

Você verá:
```
SQLite conectado com sucesso!
Database connected
Server is running on port 3000
```

---

## 🗄 Banco de dados
O banco é criado automaticamente:
```
src/database.sqlite
```

Para resetar:
1. Apague `database.sqlite`
2. Reinicie a API

---

## 🌐 Endpoints

### 📂 Categorias
- POST /categories
- GET /categories
- GET /categories/:id
- PUT /categories/:id
- DELETE /categories/:id

### 📦 Produtos
- POST /products
- GET /products
- GET /products/:id
- PUT /products/:id
- DELETE /products/:id

---

## ⚠ Observações
- Não usa migrations
- SQLite cria as tabelas automaticamente
- Não commite `database.sqlite`
- `logger.js` registra requisições

---

## 🧰 .gitignore
O projeto inclui um .gitignore configurado para ignorar arquivos sensíveis e diretórios desnecessários:

node_modules/
.env
database.sqlite
npm-debug.log


---

📜 Licença
Este projeto é open-source e está sob a licença MIT.

---