import { validateId } from "../middlewares/validate-id.middleware.js";
import { Router } from "express";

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

import { authenticateToken } from "../middlewares/auth.middleware.js";
import { uploadImage } from "../middlewares/upload.middleware.js";

const router = Router();

router.use(authenticateToken);

router.post("/", uploadImage, createPost);
router.get("/", getPosts);
router.get("/:id", getPostById);
router.patch("/:id", uploadImage, updatePost);
router.delete("/:id", deletePost);

router.post("/:id/likes", likePost);
router.delete("/:id/likes", unlikePost);

router.post("/:id/comments", createComment);
router.get("/:id/comments", getComments);

export default router;
