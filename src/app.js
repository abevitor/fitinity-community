import express from "express";
import cors from "cors";

const app = express();

// Permite receber e interpretar JSON
app.use(express.json());

// Habilita requisições de outras origens
app.use(cors());

// Rota inicial para verificar se a API está funcionando
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Fitinity Community API está funcionando!"
    });
});

export default app;