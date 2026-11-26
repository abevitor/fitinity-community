
import { verifyToken } from "../services/jwt.service.js";

export function authenticateToken(req, res, next) {
    try {
        // Recuperar o cabeçalho Authorization
        const authHeader = req.headers.authorization;

        // Verificar se o token foi enviado
        if (!authHeader) {
            return res.status(401).json({
                message: "Token de autenticação não informado."
            });
        }

        // Formato esperado: Bearer TOKEN
        const [scheme, token] = authHeader.split(" ");

        if (scheme !== "Bearer" || !token) {
            return res.status(401).json({
                message: "Formato de token inválido."
            });
        }

        // Validar token
        const decoded = verifyToken(token);

        // Disponibilizar dados do usuário na requisição
        req.user = {
            id: decoded.id,
            email: decoded.email
        };

        // Continuar para o próximo middleware ou controller
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Token inválido ou expirado."
        });
    }
}
