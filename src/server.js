import app from "./app.js";
import { pool } from "./config/database.js";

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        // Testa a conexão com o banco de dados
        await pool.query("SELECT 1");

        console.log("MySQL conectado com sucesso!");

        // Inicia o servidor
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });

    } catch (error) {
        console.error("Erro ao conectar com o MySQL:", error.message);
        process.exit(1);
    }
}

startServer();