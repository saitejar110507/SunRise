import Link from "next/link";
import { notFound } from "next/navigation";
import { notices, info, states, categories } from "@/lib/data";
import { Explorer, Contact } from "@/components/client";
type P = { params: Promise<{ page: string }> };
const titles: Record<string,string> = { central:"Central government jobs", states:"State and union territory jobs", categories:"Job categories", saved:"Saved jobs", contact:"Contact us" };
const titleOf = (p: string) => titles[p] ?? notices[p]?.title ?? info[p]?.[0];
export async function generateMetadata({ params }: P) { return { title: titleOf((await params).page) }; }
export default async function Page({ params }: P) {
  const { page } = await params; const title = titleOf(page); if (!title) notFound();
  const n = notices[page];
  const tiles = (items: string[], key: string) => <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{items.map(i => <Link key={i} className="card" href={`/jobs?${key}=${encodeURIComponent(i)}`}>{i}</Link>)}</div>;
  return <><nav aria-label="Breadcrumb" className="mt-4 text-sm"><Link href="/">Home</Link> / {title}</nav><h1>{title}</h1>
    {page === "central" && <Explorer initial={{level:"Central"}}/>}
    {page === "saved" && <Explorer savedOnly/>}
    {page === "states" && tiles(states,"state")}
    {page === "categories" && tiles(categories,"category")}
    {page === "contact" && <Contact/>}
    {info[page]?.[1].map(t => <p key={t} className="mb-3 max-w-prose">{t}</p>)}
    {n && <div className="grid gap-3 md:grid-cols-2">{n.items.map(([exam,org,d,note]) => <article key={exam} className="card"><h2 className="!mt-0">{exam}</h2><p>{org}. {n.label}: {d}. {note}</p>
      <a className="btn mt-3" href="https://example.gov.in" target="_blank" rel="noopener noreferrer">{n.action} (sample)</a></article>)}</div>}
  </>;
}
