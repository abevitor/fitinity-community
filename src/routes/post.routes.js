
import { Router } from "express";

import { authenticateToken } from "../middlewares/auth.middleware.js";
import { validateId } from "../middlewares/validate-id.middleware.js";
import { uploadImage } from "../middlewares/upload.middleware.js";

import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost
} from "../controllers/post.controller.js";

import {
  likePost,
  unlikePost
} from "../controllers/like.controller.js";

import {
  createComment,
  getComments
} from "../controllers/comment.controller.js";

const router = Router();

// Todas as rotas de publicações exigem autenticação
router.use(authenticateToken);

// Publicações
router.post("/", uploadImage, createPost);
router.get("/", getPosts);
router.get("/:id", validateId, getPostById);
router.patch("/:id", validateId, uploadImage, updatePost);
router.delete("/:id", validateId, deletePost);

// Curtidas
router.post("/:id/likes", validateId, likePost);
router.delete("/:id/likes", validateId, unlikePost);

// Comentários
router.post("/:id/comments", validateId, createComment);
router.get("/:id/comments", validateId, getComments);

export default router;
