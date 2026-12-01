
import multer from "multer";
import path from "path";
import crypto from "crypto";
import fs from "fs";
import { fileURLToPath } from "url";

// Caminho absoluto do arquivo atual
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Diretório de armazenamento das imagens
// Considerando que este arquivo está diretamente dentro de src
const uploadDir = path.join(__dirname, "uploads");

// Cria a pasta caso ela não exista
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, uploadDir);
  },

  filename: (req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const filename = `${crypto.randomUUID()}${extension}`;

    callback(null, filename);
  }
});

// Tipos MIME permitidos
const allowedMimeTypes = [
  "image/jpeg",
  "image/png",
  "image/webp"
];

// Extensões permitidas
const allowedExtensions = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp"
];

const multerUpload = multer({
  storage,

  limits: {
    fileSize: 5 * 1024 * 1024
  },

  fileFilter: (req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();

    if (
      !allowedMimeTypes.includes(file.mimetype) ||
      !allowedExtensions.includes(extension)
    ) {
      return callback(
        new Error("Formato inválido. Envie JPEG, PNG ou WebP.")
      );
    }

    callback(null, true);
  }
});

// Middleware de upload
export function uploadImage(req, res, next) {
  multerUpload.single("image")(req, res, (error) => {
    if (!error) {
      return next();
    }

    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        message: "A imagem deve ter no máximo 5 MB."
      });
    }

    return res.status(400).json({
      message: error.message || "Erro ao enviar imagem."
    });
  });
}
