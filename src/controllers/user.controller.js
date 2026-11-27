
import { pool } from "../config/database.js";
import { deleteUploadedFile } from "../services/file.service.js";

export async function uploadAvatar(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Envie uma imagem para o perfil."
      });
    }

    const [users] = await pool.execute(
      "SELECT avatar_url FROM users WHERE id = ?",
      [req.user.id]
    );

    if (users.length === 0) {
      await deleteUploadedFile(req.file.filename);

      return res.status(404).json({
        message: "Usuário não encontrado."
      });
    }

    const oldAvatar = users[0].avatar_url;
    const avatarUrl = `/uploads/${req.file.filename}`;

    await pool.execute(
      "UPDATE users SET avatar_url = ? WHERE id = ?",
      [avatarUrl, req.user.id]
    );

    if (oldAvatar) {
      await deleteUploadedFile(oldAvatar);
    }

    return res.status(200).json({
      message: "Foto de perfil atualizada com sucesso.",
      avatar_url: avatarUrl
    });
  } catch (error) {
    if (req.file) await deleteUploadedFile(req.file.filename);

    console.error("Erro ao atualizar avatar:", error.message);

    return res.status(500).json({
      message: "Erro ao atualizar foto de perfil."
    });
  }
}

export async function deleteAvatar(req, res) {
  try {
    const [users] = await pool.execute(
      "SELECT avatar_url FROM users WHERE id = ?",
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({
        message: "Usuário não encontrado."
      });
    }

    const avatarUrl = users[0].avatar_url;

    if (!avatarUrl) {
      return res.status(404).json({
        message: "Você não possui foto de perfil."
      });
    }

    await pool.execute(
      "UPDATE users SET avatar_url = NULL WHERE id = ?",
      [req.user.id]
    );

    await deleteUploadedFile(avatarUrl);

    return res.status(200).json({
      message: "Foto de perfil removida com sucesso."
    });
  } catch (error) {
    console.error("Erro ao excluir avatar:", error.message);

    return res.status(500).json({
      message: "Erro ao excluir foto de perfil."
    });
  }
}
