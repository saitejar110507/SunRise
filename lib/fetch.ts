import robotsParser from "robots-parser";
import { parse } from "./upsc";
const UA = "SunRiseBot/0.2 (job notice indexer)";
async function get(url: string) {
  const r = await fetch(url, { headers: { "user-agent": UA, accept: "text/html,text/plain" }, signal: AbortSignal.timeout(30000) })
    .catch(e => { throw new Error(`Network error (not a page response): ${e.cause?.code ?? e.message}`); });
  return { status: r.status, body: await r.text() };
}
function refuse(status: number, body: string) {
  if ([401,403,429].includes(status) || /captcha|cf-challenge|access denied/i.test(body.slice(0, 3000)))
    throw new Error(`Access restricted (HTTP ${status}). Stopping. Ask the site owner for permission or a feed.`);
  if (status !== 200) throw new Error(`HTTP ${status}`);
}
export async function collect(url: string) {
  const robotsUrl = new URL("/robots.txt", url).href, robots = await get(robotsUrl);
  if (robots.status !== 404) refuse(robots.status, robots.body);
  if (robots.status === 200 && robotsParser(robotsUrl, robots.body).isAllowed(url, UA) === false) throw new Error("robots.txt disallows this page");
  const page = await get(url);
  refuse(page.status, page.body);
  try { return { method: "http", rows: parse(page.body) }; }
  catch (e) { console.error(`Plain HTTP: ${(e as Error).message} (${page.body.length} bytes). Trying a browser.`); }
  const { chromium } = await import("playwright");
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  try {
    const tab = await browser.newPage({ userAgent: UA });
    const res = await tab.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await tab.getByText("Name of Exam").first().waitFor({ timeout: 20000 }).catch(() => {});
    const html = await tab.content();
    refuse(res?.status() ?? 0, html);
    return { method: "browser", rows: parse(html) };
  } finally { await browser.close(); }
}
