
import { Router } from "express";
import {
    getProfile,
    updateProfile
} from "../controllers/user.controller.js";

import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = Router();

// Todas as rotas deste arquivo exigem autenticação
router.use(authenticateToken);

router.get("/me", getProfile);
router.patch("/me", updateProfile);

export default router;
