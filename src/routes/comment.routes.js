
import { Router } from "express";

import { authenticateToken } from "../middlewares/auth.middleware.js";
import { validateId } from "../middlewares/validate-id.middleware.js";

import {
  updateComment,
  deleteComment
} from "../controllers/comment.controller.js";

const router = Router();

// Todas as rotas exigem autenticação
router.use(authenticateToken);

// Editar comentário
router.patch("/:id", validateId, updateComment);

// Excluir comentário
router.delete("/:id", validateId, deleteComment);

export default router;
