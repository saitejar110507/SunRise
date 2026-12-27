import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { db } from "@/lib/db";
const text = z.string().trim().min(1), day = z.string().date(), link = z.string().url().startsWith("https://");
const schema = z.object({ slug: z.string().regex(/^[a-z0-9-]+$/), title: text, org: text, category: text, level: z.enum(["Central","State"]), state: text, qualification: text, type: text, vacancies: z.number().int().positive(), opens: day, closes: day, url: link, apply_url: link, age: text, fee: text, pay: text, selection: text, exam: text, syllabus: text }).strict();
const hash = (s: string) => createHash("sha256").update(s).digest();
const allowed = (r: Request) => { const t = process.env.ADMIN_TOKEN; return !!t && t.length >= 32 && timingSafeEqual(hash(r.headers.get("authorization") ?? ""), hash(`Bearer ${t}`)); };
export async function POST(req: Request) {
  if (!allowed(req)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const r = schema.safeParse(await req.json().catch(() => null));
  if (!r.success) return Response.json({ error: r.error.issues }, { status: 400 });
  if (r.data.closes < r.data.opens) return Response.json({ error: "closes is before opens" }, { status: 400 });
  const sql = db(), row = { ...r.data, updated: new Date().toISOString().slice(0,10), sample: false };
  await sql`insert into jobs ${sql(row)} on conflict (slug) do update set ${sql(row)}`;
  return Response.json({ ok: true, slug: row.slug });
}
