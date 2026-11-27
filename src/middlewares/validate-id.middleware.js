
export function validateId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "O ID informado é inválido."
    });
  }

  req.params.id = String(id);

  next();
}
