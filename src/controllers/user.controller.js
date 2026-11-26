
import { pool } from "../config/database.js";

// CONSULTAR PERFIL
export async function getProfile(req, res) {
    try {
        const userId = req.user.id;

        const [users] = await pool.execute(
            `SELECT id, name, email, avatar_url, created_at
             FROM users
             WHERE id = ?`,
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                message: "Usuário não encontrado."
            });
        }

        return res.status(200).json({
            user: users[0]
        });

    } catch (error) {
        console.error("Erro ao consultar perfil:", error);

        return res.status(500).json({
            message: "Erro interno ao consultar perfil."
        });
    }
}

// ATUALIZAR PERFIL
export async function updateProfile(req, res) {
    try {
        const userId = req.user.id;
        const { name, email } = req.body;

        if (name === undefined && email === undefined) {
            return res.status(400).json({
                message: "Informe pelo menos um campo para atualizar."
            });
        }

        if (name !== undefined &&
            (typeof name !== "string" || !name.trim())) {
            return res.status(400).json({
                message: "Nome inválido."
            });
        }

        if (email !== undefined &&
            (typeof email !== "string" || !email.trim())) {
            return res.status(400).json({
                message: "E-mail inválido."
            });
        }

        const normalizedName =
            name === undefined ? undefined : name.trim();

        const normalizedEmail =
            email === undefined ? undefined : email.trim().toLowerCase();

        // Verificar se o novo e-mail já pertence a outra conta
        if (normalizedEmail !== undefined) {
            const [existingUsers] = await pool.execute(
                `SELECT id FROM users
                 WHERE email = ? AND id <> ?`,
                [normalizedEmail, userId]
            );

            if (existingUsers.length > 0) {
                return res.status(409).json({
                    message: "Este e-mail já está sendo utilizado."
                });
            }
        }

        const [result] = await pool.execute(
            `UPDATE users
             SET name = COALESCE(?, name),
                 email = COALESCE(?, email)
             WHERE id = ?`,
            [
                normalizedName ?? null,
                normalizedEmail ?? null,
                userId
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Usuário não encontrado."
            });
        }

        const [updatedUsers] = await pool.execute(
            `SELECT id, name, email, avatar_url, created_at
             FROM users
             WHERE id = ?`,
            [userId]
        );

        return res.status(200).json({
            message: "Perfil atualizado com sucesso!",
            user: updatedUsers[0]
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Este e-mail já está sendo utilizado."
            });
        }

        console.error("Erro ao atualizar perfil:", error);

        return res.status(500).json({
            message: "Erro interno ao atualizar perfil."
        });
    }
}
