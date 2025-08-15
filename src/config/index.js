const config = {
  env: process.env.NODE_ENV || "production",
  port: process.env.PORT || 3000,

  db: {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "",
    database: process.env.DB_NAME || "app_db",
    connectionLimit: Number(process.env.DB_CONN_LIMIT || 10),
  },
};

module.exports = { config };
