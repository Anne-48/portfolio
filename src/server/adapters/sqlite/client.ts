import "server-only";
import Database from "better-sqlite3";

// the site only reads, the seed writes
function openReadonly(): Database.Database {
  return new Database("data/portfolio.db", {
    readonly: true,
    fileMustExist: true,
  });
}

export { openReadonly };
