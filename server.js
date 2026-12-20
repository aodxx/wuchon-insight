import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const SHEET_ID = '1Rm3zGkspiyrEugi4f_vjGxz8O6flTpOuoEaTVBXo0rU';
const RANGES = {
  Dashboard: 'A1:I14', Match_Log: 'A1:M1002', Event_Master: 'A1:J1000',
  Run_Log: 'A1:I1001', Creator_Feedback: 'A1:K1002', Fight_Program: 'A1:J1000',
  Job_Queue: 'A1:O1000', Error_Log: 'A1:L1000'
};
const TYPES = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.svg':'image/svg+xml' };
const send = (res, status, data, type='application/json; charset=utf-8') => { res.writeHead(status, {'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}); res.end(data); };
let dataCache = null;
let dataCacheUntil = 0;
let dataFetch = null;

function unwrapGviz(text) {
  const start = text.indexOf('(');
  const end = text.lastIndexOf(');');
  if (start < 0 || end < start) throw new Error('Unexpected Google Sheets response');
  return JSON.parse(text.slice(start + 1, end));
}
function rowsFromTable(table) {
  const headers = table.cols.map((c, i) => c.label || c.id || `column_${i+1}`);
  if (headers[0] === 'A' && table.rows?.length === 1 && table.rows[0].c?.[0]?.v) return [];
  return (table.rows || []).map(row => {
    const item = {};
    headers.forEach((header, i) => {
      const cell = row.c?.[i];
      let value = cell?.v ?? '';
      if (typeof value === 'string' && /^Date\(/.test(value)) value = cell?.f ?? value;
      item[header] = value;
    });
    return item;
  }).filter(row => Object.values(row).some(v => v !== '' && v !== null) && !Object.values(row).some(v => v === 'Job_ID' || v === 'Error_ID'));
}
async function readSheet(sheet, range) {
  const url = new URL(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq`);
  url.searchParams.set('tqx','out:json');
  url.searchParams.set('sheet',sheet);
  url.searchParams.set('range',range);
  const response = await fetch(url, {headers:{'Accept':'application/javascript'}, signal:AbortSignal.timeout(20000)});
  if (!response.ok) throw new Error(`Google Sheets returned ${response.status} for ${sheet}`);
  const result = unwrapGviz(await response.text());
  if (result.status !== 'ok' || !result.table) throw new Error(`Google Sheets could not read ${sheet}`);
  return rowsFromTable(result.table);
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, JSON.stringify({error:'Method not allowed'}));
  if (url.pathname === '/_app/health') return send(res, 200, JSON.stringify({ok:true}));
  if (url.pathname === '/api/data') {
    try {
      if (!dataCache || Date.now() >= dataCacheUntil) {
        if (!dataFetch) dataFetch = Promise.all(Object.entries(RANGES).map(async ([sheet, range]) => [sheet, await readSheet(sheet, range)]))
          .then(entries => { dataCache = {ok:true, fetchedAt:new Date().toISOString(), data:Object.fromEntries(entries)}; dataCacheUntil = Date.now() + 30000; return dataCache; })
          .finally(() => { dataFetch = null; });
        await dataFetch;
      }
      return send(res, 200, JSON.stringify(dataCache));
    } catch (error) {
      console.error('Sheets sync failed:', error.message);
      return send(res, 502, JSON.stringify({ok:false,error:'อ่าน Google Sheet ไม่สำเร็จชั่วคราว',detail:error.message}));
    }
  }
  let pathname;
  try { pathname = decodeURIComponent(url.pathname); } catch { return send(res,400,'Bad request','text/plain; charset=utf-8'); }
  if (pathname === '/') pathname = '/index.html';
  const target = path.resolve(ROOT, `.${pathname}`);
  if (!target.startsWith(ROOT + path.sep)) return send(res,403,'Forbidden','text/plain; charset=utf-8');
  fs.readFile(target, (error, buffer) => {
    if (error) return send(res,404,'Not found','text/plain; charset=utf-8');
    res.writeHead(200, {'Content-Type':TYPES[path.extname(target)] || 'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    if (req.method === 'HEAD') return res.end();
    res.end(buffer);
  });
});
server.listen(PORT,'0.0.0.0',()=>console.log(`WUCHON INSIGHT listening on ${PORT}`));
