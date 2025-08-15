const mysql = require("mysql2/promise");

function envOrDefault(name, def) {
  const v = process.env[name];
  return v !== undefined ? v : def;
}

function getCityDbConfig(cityKey) {
  const P = cityKey.toUpperCase();

  const host = envOrDefault(
    `${P}_DB_HOST`,
    envOrDefault("DB_HOST", "127.0.0.1")
  );
  const port = Number(
    envOrDefault(`${P}_DB_PORT`, envOrDefault("DB_PORT", 3306))
  );
  const user = envOrDefault(`${P}_DB_USER`, envOrDefault("DB_USER", "root"));
  const password = envOrDefault(`${P}_DB_PASS`, envOrDefault("DB_PASS", ""));
  const database = envOrDefault(
    `${P}_DB_NAME`,
    envOrDefault("DB_NAME", "app_db")
  );
  const connectionLimit = Number(
    envOrDefault(`${P}_DB_CONN_LIMIT`, envOrDefault("DB_CONN_LIMIT", 10))
  );

  return { host, port, user, password, database, connectionLimit };
}

function createPoolFromConfig(cfg) {
  return mysql.createPool({
    host: cfg.host,
    port: cfg.port,
    user: cfg.user,
    password: cfg.password,
    database: cfg.database,
    waitForConnections: true,
    connectionLimit: cfg.connectionLimit,
    queueLimit: 0,
    namedPlaceholders: true,
  });
}

const pools = {
  medan: createPoolFromConfig(getCityDbConfig("medan")),
  asahan: createPoolFromConfig(getCityDbConfig("asahan")),
  pematang: createPoolFromConfig(getCityDbConfig("pematang")),
};

function cleanParams(params = {}) {
  return Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== undefined)
  );
}

async function queryDb(dbKey, sql, params = {}) {
  const pool = pools[dbKey];
  if (!pool) throw new Error(`Unknown DB key: ${dbKey}`);
  const [rows] = await pool.execute(sql, cleanParams(params));
  return rows;
}

module.exports = { pools, queryDb };
