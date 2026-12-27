import { readFileSync } from "node:fs";
import postgres from "postgres";
import { sampleJobs } from "../lib/data";
const sql = postgres(process.env.DATABASE_URL!, { prepare: false, ssl: /@(localhost|127\.0\.0\.1)/.test(process.env.DATABASE_URL!) ? false : "require" });
async function main() {
  await sql.unsafe(readFileSync("db/schema.sql","utf8"));
  await sql.unsafe(readFileSync("db/notices.sql","utf8"));
  if (process.argv.includes("--sample"))
    for (const { applyUrl, ...j } of sampleJobs) await sql`insert into jobs ${sql({ ...j, apply_url: applyUrl })} on conflict (slug) do nothing`;
  await sql.end();
}
main();
