
import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Fitinity Community API está funcionando!"
    });
});

// Rotas da aplicação
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

export default app;
