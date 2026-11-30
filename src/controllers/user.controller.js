
import { pool } from "../config/database.js";
import { deleteUploadedFile } from "../services/file.service.js";

// Consultar perfil do usuário autenticado
export async function getProfile(req, res) {
  try {
    const [users] = await pool.query(
      `SELECT id, name, email, avatar_url, created_at
       FROM users
       WHERE id = ?`,
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Usuário não encontrado."
      });
    }

    return res.status(200).json({
      success: true,
      user: users[0]
    });
  } catch (error) {
    console.error("Erro ao consultar perfil:", error);

    return res.status(500).json({
      success: false,
      message: "Erro interno ao consultar perfil."
    });
  }
}

// Atualizar dados do perfil
export async function updateProfile(req, res) {
  try {
    const { name, email } = req.body;

    if (!name && !email) {
      return res.status(400).json({
        success: false,
        message: "Informe pelo menos um campo para atualizar."
      });
    }

    const [users] = await pool.query(
      "SELECT id FROM users WHERE id = ?",
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Usuário não encontrado."
      });
    }

    if (email) {
      const normalizedEmail = email.trim().toLowerCase();

      const [existing] = await pool.query(
        "SELECT id FROM users WHERE email = ? AND id != ?",
        [normalizedEmail, req.user.id]
      );

      if (existing.length > 0) {
        return res.status(409).json({
          success: false,
          message: "Este e-mail já está em uso."
        });
      }
    }

    await pool.query(
      `UPDATE users
       SET name = COALESCE(?, name),
           email = COALESCE(?, email)
       WHERE id = ?`,
      [
        name ? name.trim() : null,
        email ? email.trim().toLowerCase() : null,
        req.user.id
      ]
    );

    return res.status(200).json({
      success: true,
      message: "Perfil atualizado com sucesso."
    });
  } catch (error) {
    console.error("Erro ao atualizar perfil:", error);

    return res.status(500).json({
      success: false,
      message: "Erro interno ao atualizar perfil."
    });
  }
}

// Enviar ou substituir avatar
export async function uploadAvatar(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Nenhuma imagem foi enviada."
      });
    }

    const [users] = await pool.query(
      "SELECT avatar_url FROM users WHERE id = ?",
      [req.user.id]
    );

    if (users.length === 0) {
      await deleteUploadedFile(req.file.filename);

      return res.status(404).json({
        success: false,
        message: "Usuário não encontrado."
      });
    }

    const avatarUrl = `/uploads/${req.file.filename}`;

    await pool.query(
      "UPDATE users SET avatar_url = ? WHERE id = ?",
      [avatarUrl, req.user.id]
    );

    if (users[0].avatar_url) {
      await deleteUploadedFile(users[0].avatar_url);
    }

    return res.status(200).json({
      success: true,
      message: "Avatar atualizado com sucesso.",
      avatar_url: avatarUrl
    });
  } catch (error) {
    if (req.file) {
      await deleteUploadedFile(req.file.filename);
    }

    console.error("Erro ao atualizar avatar:", error);

    return res.status(500).json({
      success: false,
      message: "Erro interno ao atualizar avatar."
    });
  }
}

// Remover avatar
export async function deleteAvatar(req, res) {
  try {
    const [users] = await pool.query(
      "SELECT avatar_url FROM users WHERE id = ?",
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Usuário não encontrado."
      });
    }

    if (!users[0].avatar_url) {
      return res.status(404).json({
        success: false,
        message: "O usuário não possui avatar."
      });
    }

    await pool.query(
      "UPDATE users SET avatar_url = NULL WHERE id = ?",
      [req.user.id]
    );

    await deleteUploadedFile(users[0].avatar_url);

    return res.status(200).json({
      success: true,
      message: "Avatar removido com sucesso."
    });
  } catch (error) {
    console.error("Erro ao remover avatar:", error);

    return res.status(500).json({
      success: false,
      message: "Erro interno ao remover avatar."
    });
  }
}
