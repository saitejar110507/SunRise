import Link from "next/link";
import { getJobs } from "@/lib/db";
import type { Job } from "@/lib/data";
import { notices, categories, status, updates } from "@/lib/data";
import { JobCard, Recent } from "@/components/client";
export default async function Home() {
  const jobs = await getJobs();
  const open = jobs.filter(j => status(j) === "Open").sort((a,b) => a.closes.localeCompare(b.closes));
  const group = (title: string, list: Job[]) => <section><h2>{title}</h2><div className="grid gap-3 md:grid-cols-2">{list.map(j => <JobCard key={j.slug} job={j}/>)}</div></section>;
  return <>
    <section className="my-6 rounded-lg bg-[#0b2a4a] p-6 text-white"><h1 className="!mt-0">Find your next government job</h1>
      <form action="/jobs" className="flex gap-2"><input name="q" aria-label="Search jobs" placeholder="Job or state" className="input text-slate-900 dark:text-white"/><button className="btn !bg-orange-700">Search</button></form>
      <div className="mt-3 flex flex-wrap gap-3 text-sm underline">{categories.slice(0,6).map(c => <Link key={c} href={`/jobs?category=${c}`}>{c}</Link>)}</div></section>
    <section><h2>Recruitment updates</h2><ul className="card space-y-2">{updates.map(u => <li key={u}>{u}</li>)}</ul></section>
    <section><h2>Popular organisations</h2><div className="flex flex-wrap gap-2">{jobs.slice(0,6).map(j => <Link key={j.slug} className="card !py-2" href={`/jobs?org=${encodeURIComponent(j.org)}`}>{j.org}</Link>)}</div></section>
    {group("Featured jobs", jobs.filter(j => ["upsc-cse","ssc-cgl"].includes(j.slug)))}
    {group("Trending (sample picks)", jobs.filter(j => ["ts-police","rrb-je"].includes(j.slug)))}
    {group("Closing soon", open.slice(0,4))}
    {group("Central government", jobs.filter(j => j.level === "Central").slice(0,4))}
    {group("State government", jobs.filter(j => j.level === "State").slice(0,4))}
    <div className="grid gap-3 md:grid-cols-2">{Object.entries(notices).map(([k,n]) => <section key={k}><h2><Link href={"/"+k}>{n.title}</Link></h2><ul className="card space-y-2">{n.items.map(i => <li key={i[0]}>{i[0]}, {i[1]}</li>)}</ul></section>)}</div>
    <Recent/>
  </>;
}
