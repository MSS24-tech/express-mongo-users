require("dotenv").config();
const app = require("./app");
const { connectDB } = require("./config/db");
const logger = require("./logger");

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;

async function start() {
  if (!MONGO_URI) {
    logger.error(
      "MONGO_URI is not set. Please set it in your environment or .env file."
    );
    process.exit(1);
  }
  await connectDB(MONGO_URI);
  app.listen(PORT, () =>
    logger.info({ msg: `Server listening on http://localhost:${PORT}` })
  );
}

if (require.main === module) {
  start();
}

module.exports = { start };
