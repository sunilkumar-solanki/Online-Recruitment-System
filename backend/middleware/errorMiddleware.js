function notFound(req, res) {
  res.status(404).json({ success: false, message: "Route not found" });
}

function errorHandler(error, req, res, next) { // eslint-disable-line no-unused-vars
  console.error(error);
  const status = error.name === "ValidationError" ? 400 : error.code === 11000 ? 409 : 500;
  res.status(status).json({ success: false, message: status === 500 ? "Internal server error" : error.message });
}

module.exports = { notFound, errorHandler };
