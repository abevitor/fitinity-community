
import fs from "fs/promises";
import path from "path";

export async function deleteUploadedFile(imageUrl) {
  if (!imageUrl) return;

  const filename = path.basename(imageUrl);
  const filePath = path.resolve("uploads", filename);

  try {
    await fs.unlink(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Erro ao excluir imagem:", error.message);
    }
  }
}
