require("dotenv").config();

module.exports = {
  mongodb: {
    server: "localhost",
    port: 27017,
    ssl: false,
    poolSize: 4,
    autoReconnect: true,
    admin: false,
    auth: [],
    database: process.env.MONGO_URI.split("/").pop(),
  },
  site: {
    baseUrl: "/",
    cookieKeyName: "mongo-express",
    cookieSecret: "cookiesecret",
    host: "0.0.0.0",
    port: process.env.PORT || 8081,
    requestSizeLimit: "50mb",
    sessionSecret: "sessionsecret",
    sslCert: "",
    sslEnabled: false,
    sslKey: "",
  },
};
