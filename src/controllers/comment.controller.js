
import { pool } from "../config/database.js";

export async function createComment(req, res) {
  try {
    const { id } = req.params;
    const { content } = req.body;

    if (!content || typeof content !== "string" || !content.trim()) {
      return res.status(400).json({
        message: "O conteúdo do comentário é obrigatório."
      });
    }

    const [posts] = await pool.execute(
      "SELECT id FROM posts WHERE id = ?",
      [id]
    );

    if (posts.length === 0) {
      return res.status(404).json({
        message: "Publicação não encontrada."
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO comments (user_id, post_id, content)
       VALUES (?, ?, ?)`,
      [req.user.id, id, content.trim()]
    );

    return res.status(201).json({
      message: "Comentário criado com sucesso.",
      comment: {
        id: result.insertId,
        user_id: req.user.id,
        post_id: Number(id),
        content: content.trim()
      }
    });
  } catch (error) {
    console.error("Erro ao criar comentário:", error.message);

    return res.status(500).json({
      message: "Erro ao criar comentário."
    });
  }
}

export async function getComments(req, res) {
  try {
    const { id } = req.params;

    const [posts] = await pool.execute(
      "SELECT id FROM posts WHERE id = ?",
      [id]
    );

    if (posts.length === 0) {
      return res.status(404).json({
        message: "Publicação não encontrada."
      });
    }

    const [comments] = await pool.execute(
      `SELECT
        c.id,
        c.user_id,
        c.post_id,
        c.content,
        c.created_at,
        c.updated_at,
        u.name AS author_name,
        u.avatar_url AS author_avatar
       FROM comments c
       INNER JOIN users u ON u.id = c.user_id
       WHERE c.post_id = ?
       ORDER BY c.created_at ASC`,
      [id]
    );

    return res.status(200).json(comments);
  } catch (error) {
    console.error("Erro ao listar comentários:", error.message);

    return res.status(500).json({
      message: "Erro ao listar comentários."
    });
  }
}

export async function updateComment(req, res) {
  try {
    const { id } = req.params;
    const { content } = req.body;

    if (!content || typeof content !== "string" || !content.trim()) {
      return res.status(400).json({
        message: "O conteúdo do comentário é obrigatório."
      });
    }

    const [comments] = await pool.execute(
      "SELECT * FROM comments WHERE id = ?",
      [id]
    );

    if (comments.length === 0) {
      return res.status(404).json({
        message: "Comentário não encontrado."
      });
    }

    if (comments[0].user_id !== req.user.id) {
      return res.status(403).json({
        message: "Você não pode editar o comentário de outro usuário."
      });
    }

    await pool.execute(
      "UPDATE comments SET content = ? WHERE id = ?",
      [content.trim(), id]
    );

    return res.status(200).json({
      message: "Comentário atualizado com sucesso.",
      comment: {
        id: Number(id),
        content: content.trim()
      }
    });
  } catch (error) {
    console.error("Erro ao editar comentário:", error.message);

    return res.status(500).json({
      message: "Erro ao editar comentário."
    });
  }
}

export async function deleteComment(req, res) {
  try {
    const { id } = req.params;

    const [comments] = await pool.execute(
      "SELECT * FROM comments WHERE id = ?",
      [id]
    );

    if (comments.length === 0) {
      return res.status(404).json({
        message: "Comentário não encontrado."
      });
    }

    if (comments[0].user_id !== req.user.id) {
      return res.status(403).json({
        message: "Você não pode excluir o comentário de outro usuário."
      });
    }

    await pool.execute(
      "DELETE FROM comments WHERE id = ?",
      [id]
    );

    return res.status(200).json({
      message: "Comentário excluído com sucesso."
    });
  } catch (error) {
    console.error("Erro ao excluir comentário:", error.message);

    return res.status(500).json({
      message: "Erro ao excluir comentário."
    });
  }
}
