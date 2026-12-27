import "server-only";
import postgres from "postgres";
import type { Job } from "./data";
let client: ReturnType<typeof postgres> | undefined;
export function db() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  return (client ??= postgres(process.env.DATABASE_URL, { max: 5, ssl: /@(localhost|127\.0\.0\.1)/.test(process.env.DATABASE_URL) ? false : "require", prepare: false }));
}
export const getJobs = () => db()<Job[]>`select slug,title,org,category,level,state,qualification,type,vacancies,
  to_char(opens,'YYYY-MM-DD') opens, to_char(closes,'YYYY-MM-DD') closes, to_char(updated,'YYYY-MM-DD') updated,
  url, apply_url "applyUrl", age,fee,pay,selection,exam,syllabus,sample from jobs order by opens desc`.then(r => [...r]);
