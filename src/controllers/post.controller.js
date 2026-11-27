
import { pool } from "../config/database.js";
import { deleteUploadedFile } from "../services/file.service.js";

export async function createPost(req, res) {
  try {
    const { content } = req.body;

    if (!content || !content.trim()) {
      if (req.file) await deleteUploadedFile(req.file.filename);

      return res.status(400).json({
        message: "O conteúdo da publicação é obrigatório."
      });
    }

    const imageUrl = req.file
      ? `/uploads/${req.file.filename}`
      : null;

    const [result] = await pool.execute(
      `INSERT INTO posts (user_id, content, image_url)
       VALUES (?, ?, ?)`,
      [req.user.id, content.trim(), imageUrl]
    );

    return res.status(201).json({
      message: "Publicação criada com sucesso.",
      post: {
        id: result.insertId,
        user_id: req.user.id,
        content: content.trim(),
        image_url: imageUrl
      }
    });
  } catch (error) {
    if (req.file) await deleteUploadedFile(req.file.filename);

    console.error("Erro ao criar publicação:", error.message);

    return res.status(500).json({
      message: "Erro interno ao criar publicação."
    });
  }
}

export async function getPosts(req, res) {
  try {
    const [posts] = await pool.execute(
      `SELECT
        p.id,
        p.user_id,
        p.content,
        p.image_url,
        p.created_at,
        p.updated_at,
        u.name AS author_name,
        u.avatar_url AS author_avatar,
        (SELECT COUNT(*) FROM likes l
          WHERE l.post_id = p.id) AS like_count,
        (SELECT COUNT(*) FROM comments c
          WHERE c.post_id = p.id) AS comment_count,
        EXISTS(
          SELECT 1 FROM likes l
          WHERE l.post_id = p.id AND l.user_id = ?
        ) AS liked_by_me
       FROM posts p
       INNER JOIN users u ON u.id = p.user_id
       ORDER BY p.created_at DESC`,
      [req.user.id]
    );

    return res.status(200).json(posts);
  } catch (error) {
    console.error("Erro ao listar publicações:", error.message);

    return res.status(500).json({
      message: "Erro ao buscar publicações."
    });
  }
}

export async function getPostById(req, res) {
  try {
    const { id } = req.params;

    const [posts] = await pool.execute(
      `SELECT
        p.id,
        p.user_id,
        p.content,
        p.image_url,
        p.created_at,
        p.updated_at,
        u.name AS author_name,
        u.avatar_url AS author_avatar,
        (SELECT COUNT(*) FROM likes l
          WHERE l.post_id = p.id) AS like_count,
        (SELECT COUNT(*) FROM comments c
          WHERE c.post_id = p.id) AS comment_count,
        EXISTS(
          SELECT 1 FROM likes l
          WHERE l.post_id = p.id AND l.user_id = ?
        ) AS liked_by_me
       FROM posts p
       INNER JOIN users u ON u.id = p.user_id
       WHERE p.id = ?`,
      [req.user.id, id]
    );

    if (posts.length === 0) {
      return res.status(404).json({
        message: "Publicação não encontrada."
      });
    }

    return res.status(200).json(posts[0]);
  } catch (error) {
    console.error("Erro ao buscar publicação:", error.message);

    return res.status(500).json({
      message: "Erro ao buscar publicação."
    });
  }
}

export async function updatePost(req, res) {
  try {
    const { id } = req.params;
    const { content, removeImage } = req.body;

    const [posts] = await pool.execute(
      "SELECT * FROM posts WHERE id = ?",
      [id]
    );

    if (posts.length === 0) {
      if (req.file) await deleteUploadedFile(req.file.filename);

      return res.status(404).json({
        message: "Publicação não encontrada."
      });
    }

    const post = posts[0];

    if (post.user_id !== req.user.id) {
      if (req.file) await deleteUploadedFile(req.file.filename);

      return res.status(403).json({
        message: "Você não pode editar uma publicação de outro usuário."
      });
    }

    if (
      content !== undefined &&
      (typeof content !== "string" || !content.trim())
    ) {
      if (req.file) await deleteUploadedFile(req.file.filename);

      return res.status(400).json({
        message: "O conteúdo não pode ficar vazio."
      });
    }

    if (
      content === undefined &&
      !req.file &&
      removeImage !== "true" &&
      removeImage !== true
    ) {
      return res.status(400).json({
        message: "Informe o conteúdo ou uma alteração de imagem."
      });
    }

    let imageUrl = post.image_url;

    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    } else if (removeImage === "true" || removeImage === true) {
      imageUrl = null;
    }

    const newContent = content !== undefined
      ? content.trim()
      : post.content;

    await pool.execute(
      `UPDATE posts
       SET content = ?, image_url = ?
       WHERE id = ?`,
      [newContent, imageUrl, id]
    );

    if (imageUrl !== post.image_url && post.image_url) {
      await deleteUploadedFile(post.image_url);
    }

    return res.status(200).json({
      message: "Publicação atualizada com sucesso.",
      post: {
        id: Number(id),
        user_id: post.user_id,
        content: newContent,
        image_url: imageUrl
      }
    });
  } catch (error) {
    if (req.file) await deleteUploadedFile(req.file.filename);

    console.error("Erro ao editar publicação:", error.message);

    return res.status(500).json({
      message: "Erro ao editar publicação."
    });
  }
}

export async function deletePost(req, res) {
  try {
    const { id } = req.params;

    const [posts] = await pool.execute(
      "SELECT * FROM posts WHERE id = ?",
      [id]
    );

    if (posts.length === 0) {
      return res.status(404).json({
        message: "Publicação não encontrada."
      });
    }

    const post = posts[0];

    if (post.user_id !== req.user.id) {
      return res.status(403).json({
        message: "Você não pode excluir uma publicação de outro usuário."
      });
    }

    await pool.execute(
      "DELETE FROM posts WHERE id = ?",
      [id]
    );

    await deleteUploadedFile(post.image_url);

    return res.status(200).json({
      message: "Publicação excluída com sucesso."
    });
  } catch (error) {
    console.error("Erro ao excluir publicação:", error.message);

    return res.status(500).json({
      message: "Erro ao excluir publicação."
    });
  }
}
