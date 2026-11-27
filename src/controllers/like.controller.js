
import { pool } from "../config/database.js";

export async function likePost(req, res) {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [posts] = await pool.execute(
      "SELECT id FROM posts WHERE id = ?",
      [id]
    );

    if (posts.length === 0) {
      return res.status(404).json({
        message: "Publicação não encontrada."
      });
    }

    try {
      await pool.execute(
        "INSERT INTO likes (user_id, post_id) VALUES (?, ?)",
        [userId, id]
      );
    } catch (error) {
      if (error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "Você já curtiu esta publicação."
        });
      }

      throw error;
    }

    return res.status(201).json({
      message: "Publicação curtida com sucesso."
    });
  } catch (error) {
    console.error("Erro ao curtir publicação:", error.message);

    return res.status(500).json({
      message: "Erro ao curtir publicação."
    });
  }
}

export async function unlikePost(req, res) {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [result] = await pool.execute(
      "DELETE FROM likes WHERE user_id = ? AND post_id = ?",
      [userId, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Você ainda não curtiu esta publicação."
      });
    }

    return res.status(200).json({
      message: "Curtida removida com sucesso."
    });
  } catch (error) {
    console.error("Erro ao remover curtida:", error.message);

    return res.status(500).json({
      message: "Erro ao remover curtida."
    });
  }
}
