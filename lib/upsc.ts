import { load } from "cheerio";
export const SOURCE = "https://www.upsc.gov.in/exam-notification/";
const iso = (s: string) => { const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : null; };
export function parse(html: string) {
  const $ = load(html);
  const table = $("table").filter((_, t) => /Name of Exam/i.test($(t).text())).first();
  const heads = table.find("tr").first().children("th,td").map((_, c) => $(c).text().trim().toLowerCase()).get();
  const col = (w: string) => heads.findIndex(h => h.includes(w));
  const [name, note, exam, last, doc] = ["name of exam","notification date","commencement","last date","document"].map(col);
  if ([name, note, last].includes(-1)) throw new Error("UPSC table not found. The page layout may have changed.");
  const rows = table.find("tr").toArray().flatMap(tr => {
    const td = $(tr).children("th,td"); if (!td.length || /name of exam/i.test(td.eq(0).text())) return [];
    const text = (i: number) => td.eq(i).text().replace(/\s+/g, " ").trim();
    const href = td.eq(doc).find("a").attr("href");
    const title = text(name), notified = iso(text(note)), closes = iso(text(last));
    if (!title || !notified || !closes) throw new Error(`Could not read row: ${title}`);
    return [{ title, notified, exam_date: iso(text(exam)), closes, doc_url: href ? new URL(href, SOURCE).href : null }];
  });
  if (!rows.length) throw new Error("Table found but it has no notices.");
  return rows;
}
