import mysql from "mysql2/promise";
import "dotenv/config";

const createPool = (config) => mysql.createPool(config);


global.pool =
  global.pool ||
  createPool({
    host: process.env.DB_HOST_EMPRESA || "localhost",
    user: process.env.DB_USER_EMPRESA || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME_EMPRESA || "venta",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

export const pool = global.pool;
