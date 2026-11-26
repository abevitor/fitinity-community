
import { pool } from "../config/database.js";
import bcrypt from "bcrypt";
import { generateToken } from "../services/jwt.service.js";

// CADASTRO
export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        // Validar campos obrigatórios
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Nome, e-mail e senha são obrigatórios."
            });
        }

        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (!normalizedName || !normalizedEmail) {
            return res.status(400).json({
                message: "Nome e e-mail não podem estar vazios."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "A senha deve possuir pelo menos 8 caracteres."
            });
        }

        // Verificar se o e-mail já existe
        const [existingUser] = await pool.execute(
            "SELECT id FROM users WHERE email = ?",
            [normalizedEmail]
        );

        if (existingUser.length > 0) {
            return res.status(409).json({
                message: "Este e-mail já está cadastrado."
            });
        }

        // Gerar hash da senha
        const passwordHash = await bcrypt.hash(password, 10);

        // Inserir usuário no banco
        const [result] = await pool.execute(
            `INSERT INTO users (name, email, password_hash)
             VALUES (?, ?, ?)`,
            [normalizedName, normalizedEmail, passwordHash]
        );

        return res.status(201).json({
            message: "Usuário cadastrado com sucesso!",
            user: {
                id: result.insertId,
                name: normalizedName,
                email: normalizedEmail
            }
        });

    } catch (error) {
        // Proteção adicional contra e-mail duplicado
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Este e-mail já está cadastrado."
            });
        }

        console.error("Erro no cadastro:", error);

        return res.status(500).json({
            message: "Erro interno ao cadastrar usuário."
        });
    }
}

// LOGIN
export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "E-mail e senha são obrigatórios."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Buscar usuário pelo e-mail
        const [users] = await pool.execute(
            "SELECT * FROM users WHERE email = ?",
            [normalizedEmail]
        );

        if (users.length === 0) {
            return res.status(401).json({
                message: "E-mail ou senha inválidos."
            });
        }

        const user = users[0];

        // Comparar senha enviada com hash armazenado
        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "E-mail ou senha inválidos."
            });
        }

        // Gerar token JWT
        const token = generateToken(user);

        return res.status(200).json({
            message: "Login realizado com sucesso!",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                avatar_url: user.avatar_url
            }
        });

    } catch (error) {
        console.error("Erro no login:", error);

        return res.status(500).json({
            message: "Erro interno ao realizar login."
        });
    }
}
