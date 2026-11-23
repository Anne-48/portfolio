import "server-only";
import mysql, { type Pool } from "mysql2/promise";
import { requireEnv } from "@/server/env";

let pool: Pool | undefined;

// created on first use, so the build does not require the DB_* variables
function getPool(): Pool {
  pool ??= mysql.createPool({
    host: requireEnv("DB_HOST"),
    port: Number(requireEnv("DB_PORT")),
    user: requireEnv("DB_USER"),
    password: requireEnv("DB_PASSWORD"),
    database: requireEnv("DB_NAME"),
    connectionLimit: 5,
  });
  return pool;
}

export { getPool };
