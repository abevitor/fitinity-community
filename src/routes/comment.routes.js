
import { Router } from "express";

import {
  updateComment,
  deleteComment
} from "../controllers/comment.controller.js";

import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(authenticateToken);

router.patch("/:id", updateComment);
router.delete("/:id", deleteComment);

export default router;
