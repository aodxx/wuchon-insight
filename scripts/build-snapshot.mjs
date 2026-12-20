import fs from 'node:fs/promises';
import path from 'node:path';

const SHEET_ID = '1Rm3zGkspiyrEugi4f_vjGxz8O6flTpOuoEaTVBXo0rU';
const RANGES = {
  Dashboard: 'A1:I14', Match_Log: 'A1:M1002', Event_Master: 'A1:J1000',
  Run_Log: 'A1:I1001', Creator_Feedback: 'A1:K1002', Fight_Program: 'A1:J1000',
  Job_Queue: 'A1:O1000', Error_Log: 'A1:L1000'
};

function unwrapGviz(text) {
  const start = text.indexOf('(');
  const end = text.lastIndexOf(');');
  if (start < 0 || end < start) throw new Error('Unexpected Google Sheets response');
  return JSON.parse(text.slice(start + 1, end));
}
function rowsFromTable(table) {
  const headers = table.cols.map((c, i) => c.label || c.id || `column_${i + 1}`);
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
  url.searchParams.set('tqx', 'out:json');
  url.searchParams.set('sheet', sheet);
  url.searchParams.set('range', range);
  const response = await fetch(url, {headers: {Accept: 'application/javascript'}, signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw new Error(`Google Sheets returned ${response.status} for ${sheet}`);
  const result = unwrapGviz(await response.text());
  if (result.status !== 'ok' || !result.table) throw new Error(`Google Sheets could not read ${sheet}`);
  return rowsFromTable(result.table);
}

const entries = await Promise.all(Object.entries(RANGES).map(async ([sheet, range]) => [sheet, await readSheet(sheet, range)]));
const payload = {ok: true, fetchedAt: new Date().toISOString(), data: Object.fromEntries(entries)};
const dist = path.resolve('dist');
await fs.mkdir(dist, {recursive: true});
for (const file of ['index.html', 'styles.css', 'app.js', 'sync.js']) await fs.copyFile(file, path.join(dist, file));
await fs.writeFile(path.join(dist, 'data.json'), `${JSON.stringify(payload)}\n`);
console.log(`Snapshot created at ${payload.fetchedAt}; ${entries.map(([name, rows]) => `${name}=${rows.length}`).join(', ')}`);
