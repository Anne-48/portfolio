import { existsSync, mkdirSync, rmSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { loadProjects } from "./source-dynamodb";
import { seedDatabase } from "./seeder";

const DB_PATH = "data/portfolio.db";

async function main() {
  // in dev the aws credentials come from .env.local, in production from the environment
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");

  // reads before deleting, if dynamodb fails the old db stays
  const projects = await loadProjects();

  // db recreated from scratch on every seed, no old schema is left behind
  mkdirSync("data", { recursive: true });
  rmSync(DB_PATH, { force: true });

  const db = new DatabaseSync(DB_PATH);
  try {
    console.log(`seed ok: ${seedDatabase(db, projects)} projects`);
  } finally {
    db.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
