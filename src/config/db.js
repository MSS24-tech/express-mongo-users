const mongoose = require("mongoose");
const logger = require("../logger");

async function connectDB(uri) {
  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(uri, { autoIndex: true });
    logger.info({ msg: "MongoDB connected", uri: sanitizeUri(uri) });
  } catch (err) {
    logger.error({ msg: "MongoDB connection error", error: err.message });
    throw err;
  }
}

function sanitizeUri(uri) {
  try {
    const url = new URL(uri);
    if (url.password) url.password = "***";
    return url.toString();
  } catch {
    return uri;
  }
}

module.exports = { connectDB };
