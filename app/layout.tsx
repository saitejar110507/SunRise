import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import { Sunrise } from "lucide-react";
import { getJobs } from "@/lib/db";
import { JobsProvider } from "@/components/jobs-context";
import { Chrome } from "@/components/client";
export const metadata: Metadata = { title:{default:"SunRise: government jobs information",template:"%s | SunRise"}, description:"Sample portal for Indian government job notifications, admit cards and results.", openGraph:{siteName:"SunRise",type:"website"} };
const nav = [["/jobs","Latest jobs"],["/central","Central"],["/states","States"],["/categories","Categories"],["/admit-cards","Admit cards"],["/results","Results"],["/answer-keys","Answer keys"],["/exams","Exams"],["/notices","UPSC notices"],["/saved","Saved"]];
const foot = [["about","About"],["contact","Contact"],["faq","FAQ"],["how-to-apply","How to apply"],["preparation","Preparation"],["disclaimer","Disclaimer"],["privacy","Privacy"],["terms","Terms"]];
export const dynamic = "force-dynamic";
export default async function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN" suppressHydrationWarning><body>
    <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
    <p className="bg-orange-100 px-4 py-1 text-center text-xs text-slate-900">Demonstration site with sample data. Not a government website.</p>
    <header className="border-b-4 border-orange-500 bg-[#0b2a4a] text-white">
      <div className="wrap flex items-center justify-between py-2"><Link href="/" className="flex items-center gap-2 text-2xl font-bold"><Sunrise className="text-orange-400"/>SunRise</Link><Chrome/></div>
      <details className="wrap md:hidden"><summary className="py-3">Menu</summary>{nav.map(([h,l]) => <a key={h} href={h} className="block py-3">{l}</a>)}</details>
      <nav aria-label="Main" className="wrap hidden flex-wrap gap-5 pb-3 text-sm md:flex">{nav.map(([h,l]) => <Link key={h} href={h}>{l}</Link>)}</nav>
    </header>
    <main id="main" className="wrap min-h-screen pb-12"><JobsProvider jobs={await getJobs()}>{children}</JobsProvider></main>
    <footer className="bg-[#0b2a4a] py-6 text-sm text-white"><div className="wrap flex flex-wrap gap-4">{foot.map(([h,l]) => <Link key={h} href={"/"+h}>{l}</Link>)}
      <p className="w-full border-t border-green-600 pt-3">Never pay anyone who promises a government job.</p></div></footer>
  </body></html>;
}
