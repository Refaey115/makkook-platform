/**
 * Zero-install local Postgres for development (via embedded-postgres). Port 5434
 * to avoid clashing with the IQ&EQ (5432) and Big Five (5433) dev DBs, so all
 * three apps can run side by side. Production uses the Postgres service in
 * docker-compose.
 *
 *   npx tsx scripts/dev-db.ts start   # start & keep running (Ctrl+C to stop)
 *   npx tsx scripts/dev-db.ts init    # start, create db, then exit (for CI)
 *
 * Connection: postgresql://makkook:makkook@localhost:5434/makkook
 */
import EmbeddedPostgres from "embedded-postgres";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", ".pgdata");

export async function makeServer() {
  return new EmbeddedPostgres({
    databaseDir: dataDir,
    user: "makkook",
    password: "makkook",
    port: 5434,
    persistent: true,
    initdbFlags: ["--encoding=UTF8", "--locale=C"],
  });
}

async function ensureStarted(pg: EmbeddedPostgres) {
  const fs = await import("node:fs");
  if (!fs.existsSync(path.join(dataDir, "PG_VERSION"))) {
    console.log("Initialising Postgres data dir…");
    await pg.initialise();
  }
  await pg.start();
  try {
    await pg.createDatabase("makkook");
    console.log("Created database 'makkook'.");
  } catch {
    console.log("Database 'makkook' already exists.");
  }
}

async function main() {
  const cmd = process.argv[2] ?? "start";
  const pg = await makeServer();
  await ensureStarted(pg);
  console.log("Postgres up at postgresql://makkook:makkook@localhost:5434/makkook");
  if (cmd === "init") {
    await pg.stop();
    console.log("init complete; stopped.");
    return;
  }
  console.log("Running. Press Ctrl+C to stop.");
  process.on("SIGINT", async () => {
    await pg.stop();
    process.exit(0);
  });
  await new Promise(() => {});
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
