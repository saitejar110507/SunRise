"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Bookmark, Moon, Share2, Printer, ArrowUp } from "lucide-react";
import { z } from "zod";
import { useJobs } from "./jobs-context";
import { status, date, Job } from "@/lib/data";

const read = (k: string): string[] => { try { return JSON.parse(localStorage.getItem(k) ?? "[]"); } catch { return []; } };
const write = (k: string, v: string[]) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export function Chrome() {
  const [top, setTop] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", read("theme")[0] === "dark");
    const f = () => setTop(scrollY > 500); addEventListener("scroll", f); return () => removeEventListener("scroll", f);
  }, []);
  return <>
    <button aria-label="Toggle dark mode" className="p-3" onClick={() => write("theme", [document.documentElement.classList.toggle("dark") ? "dark" : "light"])}><Moon size={20}/></button>
    {top && <button aria-label="Scroll to top" className="btn noprint fixed bottom-4 right-4" onClick={() => scrollTo({top:0,behavior:"smooth"})}><ArrowUp size={18}/></button>}
  </>;
}

export function Save({ slug }: { slug: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(read("saved").includes(slug)), [slug]);
  return <button className="btn" aria-pressed={on} onClick={() => {
    const rest = read("saved").filter(s => s !== slug); write("saved", on ? rest : [...rest, slug]); setOn(!on);
  }}><Bookmark size={16} fill={on ? "currentColor" : "none"}/>{on ? "Saved" : "Save"}</button>;
}

export function JobCard({ job: j }: { job: Job }) {
  const s = status(j);
  return <article className="card flex flex-col gap-2 border-l-4 !border-l-orange-500">
    <p className={`text-sm font-semibold ${s === "Open" ? "text-green-700 dark:text-green-400" : "text-slate-500"}`} suppressHydrationWarning>{s}, closes {date(j.closes)}</p>
    <h3 className="text-lg font-bold">{j.title}</h3>
    <p className="text-sm">{j.org}. {j.category} department, {j.state}</p>
    <p className="text-sm">{j.vacancies.toLocaleString("en-IN")} vacancies. {j.qualification}</p>
    <p className="text-xs text-slate-500">Opens {date(j.opens)}. Updated {date(j.updated)}. {j.sample && "Sample listing."}</p>
    <div className="flex gap-2"><Link className="btn" href={`/jobs/${j.slug}`}>View details</Link><Save slug={j.slug}/></div>
  </article>;
}

export function Explorer({ initial = {}, savedOnly = false }: { initial?: Record<string,string>; savedOnly?: boolean }) {
  const jobs = useJobs();
  const [f, setF] = useState<Record<string,string>>(initial);
  const [sort, setSort] = useState("newest");
  const [ids, setIds] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => { setIds(read("saved")); setRecent(read("searches")); }, []);
  const keys = { level:"Government", qualification:"Qualification", category:"Category", state:"Location", org:"Organisation", type:"Job type" } as const;
  const q = (f.q ?? "").toLowerCase();
  const list = jobs.filter(j => (!savedOnly || ids.includes(j.slug))
    && [j.title,j.org,j.category,j.state,j.qualification].join(" ").toLowerCase().includes(q)
    && (Object.keys(keys) as (keyof typeof keys)[]).every(k => !f[k] || j[k] === f[k] || (k === "category" && j.qualification === f[k]))
    && (!f.status || status(j) === f.status) && (!f.by || j.closes <= f.by))
    .sort((a,b) => sort === "newest" ? b.opens.localeCompare(a.opens) : a.closes.localeCompare(b.closes));
  const set = (k: string, v: string) => setF({ ...f, [k]: v });
  const select = (k: string, label: string, opts: string[]) =>
    <select key={k} aria-label={label} className="input" value={f[k] ?? ""} onChange={e => set(k, e.target.value)}>
      <option value="">{label}: all</option>{[...new Set([...opts, ...(f[k] ? [f[k]] : [])])].map(o => <option key={o}>{o}</option>)}
    </select>;
  return <div className="space-y-4">
    <input className="input" type="search" list="hints" aria-label="Search jobs" placeholder="Search title, organisation, state or qualification" value={f.q ?? ""} onChange={e => set("q", e.target.value)}
      onBlur={() => { if (f.q) { const n = [f.q, ...recent.filter(r => r !== f.q)].slice(0,5); setRecent(n); write("searches", n); } }}/>
    <datalist id="hints">{[...recent, ...jobs.map(j => j.title)].map((h,i) => <option key={i} value={h}/>)}</datalist>
    <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
      {Object.entries(keys).map(([k,label]) => select(k, label, jobs.map(j => j[k as keyof typeof keys])))}
      {select("status","Status",["Open","Upcoming","Closed"])}
      <label className="text-xs">Deadline on or before<input type="date" className="input" value={f.by ?? ""} onChange={e => set("by", e.target.value)}/></label>
      <select aria-label="Sort" className="input" value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest first</option><option value="deadline">Deadline first</option></select>
    </div>
    <div className="flex flex-wrap items-center gap-2 text-sm"><span role="status">{list.length} jobs</span>
      {Object.entries(f).filter(([,v]) => v).map(([k,v]) => <button key={k} className="rounded-full border px-3 py-1" onClick={() => set(k,"")}>{v} ✕</button>)}
      <button className="underline" onClick={() => setF({})}>Clear filters</button></div>
    <div className="grid gap-3 md:grid-cols-2">{list.map(j => <JobCard key={j.slug} job={j}/>)}</div>
    {!list.length && <p className="card">No jobs match. Clear a filter or try a shorter search.</p>}
  </div>;
}

export function Actions({ job }: { job: Job }) {
  const [msg, setMsg] = useState("");
  useEffect(() => write("viewed", [job.slug, ...read("viewed").filter(s => s !== job.slug)].slice(0,4)), [job.slug]);
  const toast = (m: string) => { setMsg(m); setTimeout(() => setMsg(""), 2500); };
  const copy = async (t: string) => { try { await navigator.clipboard.writeText(t); toast("Link copied"); } catch { toast("Could not copy"); } };
  return <div className="noprint flex flex-wrap gap-2">
    <Save slug={job.slug}/>
    <button className="btn" onClick={() => navigator.share ? navigator.share({title:job.title,url:location.href}).catch(()=>{}) : copy(location.href)}><Share2 size={16}/>Share</button>
    <button className="btn" onClick={() => copy(job.url)}>Copy notification link</button>
    <button className="btn" onClick={() => print()}><Printer size={16}/>Print</button>
    {msg && <p role="status" className="card fixed bottom-20 right-4">{msg}</p>}
  </div>;
}

export function Recent() {
  const jobs = useJobs();
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => setIds(read("viewed")), []);
  if (!ids.length) return null;
  return <section><h2>Recently viewed</h2><div className="grid gap-3 md:grid-cols-2">{jobs.filter(j => ids.includes(j.slug)).map(j => <JobCard key={j.slug} job={j}/>)}</div></section>;
}

const schema = z.object({ name: z.string().min(2,"Enter your name"), email: z.string().email("Enter a valid email"), message: z.string().min(10,"Write at least 10 characters") });
export function Contact() {
  const [msg, setMsg] = useState("");
  return <form noValidate className="max-w-lg space-y-3" onSubmit={e => { e.preventDefault();
    const r = schema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    setMsg(r.success ? "Checked. This demo does not send messages." : r.error.issues[0].message); }}>
    {["name","email","message"].map(n => <label key={n} className="block capitalize">{n}<input name={n} className="input"/></label>)}
    <button className="btn">Check message</button><p role="status">{msg}</p>
  </form>;
}
