const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
};

const errorHandler = (error, req, res, next) => {
  console.error(error);

  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors: messages
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid value supplied." });
  }

  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ success: false, message: "Invalid JSON request body." });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error."
  });
};

module.exports = { notFound, errorHandler };
