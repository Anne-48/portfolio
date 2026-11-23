import "server-only";
import { DatabaseSync } from "node:sqlite";

// the site only reads, the seed writes
// node:sqlite comes with node, so there is no native module to build on the host
function openReadonly(): DatabaseSync {
  return new DatabaseSync("data/portfolio.db", { readOnly: true });
}

export { openReadonly };
