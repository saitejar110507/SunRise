import { db } from "@/lib/db";
import { date } from "@/lib/data";
import { SOURCE } from "@/lib/upsc";
export const dynamic = "force-dynamic";
export const metadata = { title: "UPSC notices" };
export default async function Page() {
  const rows = await db()<{ title: string; closes: string; doc_url: string | null }[]>`select title, to_char(closes,'YYYY-MM-DD') closes, doc_url from notices where status = 'approved' order by notified desc`;
  return <><h1>UPSC notices</h1><p className="mb-3 text-sm">Source: Union Public Service Commission. Check all details there.</p>
    {!rows.length && <p>No approved notices yet.</p>}
    <div className="grid gap-3 md:grid-cols-2">{rows.map(n => <article key={n.title} className="card"><h2 className="!mt-0">{n.title}</h2><p className="mb-3">Last date: {date(n.closes)}</p>
      <a className="btn" href={n.doc_url ?? SOURCE} target="_blank" rel="noopener noreferrer">Official source</a></article>)}</div></>;
}
