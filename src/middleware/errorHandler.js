const logger = require("../logger");

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const payload = {
    message: err.message || "Internal Server Error",
  };

  // Mongoose duplicate key
  if (err && err.code === 11000) {
    const key = Object.keys(err.keyValue || {})[0];
    payload.message = `Duplicate value for field: ${key}`;
    return res.status(409).json(payload);
  }

  // Mongoose validation errors
  if (err && err.name === "ValidationError") {
    payload.message = Object.values(err.errors)
      .map((e) => e.message)
      .join("; ");
    return res.status(400).json(payload);
  }

  logger.error({
    msg: "Unhandled error",
    error: err.message,
    stack: err.stack,
  });
  return res.status(status).json(payload);
}

module.exports = errorHandler;
