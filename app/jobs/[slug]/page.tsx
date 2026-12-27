import Link from "next/link";
import { notFound } from "next/navigation";
import { getJobs } from "@/lib/db";
import { date } from "@/lib/data";
import { Actions, JobCard } from "@/components/client";
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const { slug } = await params; const j = (await getJobs()).find(x => x.slug === slug); return { title: j ? `${j.title}, ${j.org}` : "Job not found" }; }
export default async function Page({ params }: P) {
  const { slug } = await params; const jobs = await getJobs(); const j = jobs.find(x => x.slug === slug); if (!j) notFound();
  const sections: [string,string][] = [
    ["Overview",`${j.org} is recruiting for ${j.vacancies} posts of ${j.title}.`],
    ["Department",`${j.category}, ${j.level} government. Location: ${j.state}.`],
    ["Qualification",j.qualification], ["Age limit and relaxation",j.age], ["Application fee",j.fee],
    ["Selection process",j.selection], ["Exam pattern",j.exam], ["Syllabus",j.syllabus], ["Salary",j.pay],
  ];
  return <article>
    <nav aria-label="Breadcrumb" className="mt-4 text-sm"><Link href="/">Home</Link> / <Link href="/jobs">Jobs</Link> / {j.title}</nav>
    <h1>{j.title}</h1><Actions job={j}/>
    <h2>Important dates</h2><table className="card w-full text-left"><tbody>{[["Applications open",j.opens],["Last date",j.closes],["Last updated",j.updated]].map(([k,v]) => <tr key={k}><th className="p-2">{k}</th><td>{date(v)}</td></tr>)}</tbody></table>
    {sections.map(([h,t]) => <section key={h}><h2>{h}</h2><p>{t}</p></section>)}
    <h2>Important links</h2><p className="text-sm">{j.sample ? "These are placeholders, not official links." : "Check every detail in the official notification."}</p>
    <div className="my-3 flex flex-wrap gap-3"><a className="btn" href={j.url} rel="noopener noreferrer" target="_blank">Official notification</a><a className="btn !bg-orange-700" href={j.applyUrl} rel="noopener noreferrer" target="_blank">Apply online</a><Link href="/how-to-apply">Informational: how to apply</Link></div>
    <h2>Related jobs</h2><div className="grid gap-3 md:grid-cols-2">{jobs.filter(x => x.slug !== j.slug && (x.category === j.category || x.level === j.level)).slice(0,2).map(x => <JobCard key={x.slug} job={x}/>)}</div>
  </article>;
}
