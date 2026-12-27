import { Explorer } from "@/components/client";
export const metadata = { title:"Latest government jobs" };
export default async function Page({ searchParams }: { searchParams: Promise<Record<string,string>> }) {
  const p = await searchParams;
  return <><h1>Latest government jobs</h1><Explorer key={JSON.stringify(p)} initial={p}/></>;
}
