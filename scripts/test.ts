import { createServer } from "node:http";
import assert from "node:assert/strict";
import { collect } from "../lib/fetch";
const head = ["Name of Exam","Notification Date","Date of Commencement of Examination","Duration","Last date for submission of Application","Apply","Document(s)"];
const row = ["CBI (DSP) LDCE, 2027","16/12/2026","27/02/2027","Two Days","05/01/2027, 06:00 PM","",'<a href="/a.pdf">View</a>'];
const table = `<table>${[head,row].map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const pages: Record<string,[number,string]> = { "/static":[200,table], "/js":[200,`<div id=x>Loading</div><script>x.innerHTML=${JSON.stringify(table)}</script>`], "/blocked":[403,"Access Denied"], "/empty":[200,"<p>nothing</p>"] };
const server = createServer((q, r) => { const [s,b] = pages[q.url!] ?? [404,""]; r.writeHead(s,{"content-type":"text/html"}); r.end(b); });
server.listen(0, async () => {
  const base = `http://localhost:${(server.address() as { port: number }).port}`;
  try {
    for (const [path, method] of [["/static","http"],["/js","browser"]]) {
      const out = await collect(base+path);
      assert.equal(out.method, method); assert.equal(out.rows[0].closes, "2027-01-05"); assert.equal(out.rows[0].title, row[0]);
      console.log("PASS", path, JSON.stringify(out.rows[0]));
    }
    await assert.rejects(collect(base+"/blocked"), /restricted/); console.log("PASS /blocked");
    await assert.rejects(collect(base+"/empty"), /not found/); console.log("PASS /empty");
  } finally { server.close(); }
});
