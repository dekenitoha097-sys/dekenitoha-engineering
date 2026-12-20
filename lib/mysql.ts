import mysql, { type Pool } from "mysql2/promise";

const globalForMysql = globalThis as typeof globalThis & { portfolioMysqlPool?: Pool };

export const mysqlPool = globalForMysql.portfolioMysqlPool ?? mysql.createPool({
  host: process.env.DATABASE_HOST || "localhost",
  user: process.env.DATABASE_USER || "root",
  password: process.env.DATABASE_PASSWORD || "",
  database: process.env.DATABASE_NAME || "portfolio_analytics",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

if (process.env.NODE_ENV !== "production") {
  globalForMysql.portfolioMysqlPool = mysqlPool;
}
