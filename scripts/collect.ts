import postgres from "postgres";
import { SOURCE } from "../lib/upsc";
import { collect } from "../lib/fetch";
async function main() {
  const { method, rows: found } = await collect(process.env.SOURCE_URL || SOURCE);
  console.log(`Found ${found.length} notices via ${method}`);
  if (process.argv.includes("--dry")) return console.table(found);
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set. Add it to .env.local");
  const sql = postgres(process.env.DATABASE_URL!, { prepare: false, ssl: /@(localhost|127\.0\.0\.1)/.test(process.env.DATABASE_URL!) ? false : "require" });
  for (const n of found)
    await sql`insert into notices ${sql(n)} on conflict (title) do update set
      status = case when (notices.notified, notices.exam_date, notices.closes, notices.doc_url)
        is distinct from (excluded.notified, excluded.exam_date, excluded.closes, excluded.doc_url) then 'pending' else notices.status end,
      notified = excluded.notified, exam_date = excluded.exam_date, closes = excluded.closes, doc_url = excluded.doc_url, last_seen = now()`;
  await sql.end();
}
main().catch(e => { console.error(e.message); process.exit(1); });
