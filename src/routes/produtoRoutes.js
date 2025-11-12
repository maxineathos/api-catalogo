import { Router } from "express";
import ProdutoController from "../controllers/ProdutoController.js";

// Router Express para gerenciar rotas de produtos
const router = Router();

// GET /produtos - lista todos os produtos
router.get("/produtos", ProdutoController.listarTodos);
// GET /produtos/:id - busca um produto específico por ID
router.get("/produtos/:id", ProdutoController.buscaPorId);
// POST /produtos - cria um novo produto
router.post("/produtos", ProdutoController.criar);
// PUT /produtos/:id - atualiza um produto existente
router.put("/produtos/:id", ProdutoController.atualizar);
// DELETE /produtos/:id - deleta um produto
router.delete("/produtos/:id", ProdutoController.deletar);

export default router;
