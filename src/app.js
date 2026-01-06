const express = require("express");
const cors = require("cors");
const pinoHttp = require("pino-http");
const logger = require("./logger");
const usersRouter = require("./routes/users");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(pinoHttp({ logger }));
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/users", usersRouter);
app.use(errorHandler);

module.exports = app;
