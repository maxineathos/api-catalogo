import express from 'express';
import produtoRoutes from './routes/produtoRoutes.js'

// Porta onde o servidor escuta
const PORT = 3000;

// Inicializa aplicação Express
const app = express();
// Middleware para parsear JSON automaticamente do corpo das requisições
app.use(express.json());

// Rota raiz para verificar se a API está rodando
app.get('/', (req, res) => {
    res.status(200).send("Bem-vindo à API do Catálogo!");
});

// Monta rotas de produtos
app.use(produtoRoutes)

// Inicia o servidor na porta especificada
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}/`);
});