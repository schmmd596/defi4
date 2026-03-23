const errorHandler = (err, req, res, next) => {
  console.error("Erreur:", err.stack || err.message);

  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: "Erreur de validation", errors: messages });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({
      message: `La valeur du champ '${field}' existe déjà.`,
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Identifiant invalide." });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    message: err.message || "Erreur interne du serveur.",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

module.exports = errorHandler;
