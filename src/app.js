
import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import postRoutes from "./routes/post.routes.js";
import commentRoutes from "./routes/comment.routes.js";

import {
  notFound,
  errorHandler
} from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Fitinity Community API está funcionando!"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);

// Sempre depois das rotas
app.use(notFound);
app.use(errorHandler);

export default app;
