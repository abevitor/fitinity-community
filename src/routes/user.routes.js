
import { Router } from "express";

import {
  getProfile,
  updateProfile,
  uploadAvatar,
  deleteAvatar
} from "../controllers/user.controller.js";

import { authenticateToken } from "../middlewares/auth.middleware.js";
import { uploadImage } from "../middlewares/upload.middleware.js";

const router = Router();

router.use(authenticateToken);

router.get("/me", getProfile);
router.patch("/me", updateProfile);

router.post("/me/avatar", uploadImage, uploadAvatar);
router.delete("/me/avatar", deleteAvatar);

export default router;
