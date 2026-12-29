export type Row = Record<string, unknown>;
export type FieldInfo = { path: string; count: number; types: string[]; kind: string };
export type Issue = { level: 'error'|'warning'|'info'; title: string; detail: string; path?: string };
export type Analysis = { root: unknown; rows: Row[]; fields: FieldInfo[]; issues: Issue[]; company: string; filingsPath: string; duplicates: number; missing: number; dates: {path:string; date:Date; row:Row}[] };
const flatten = (value: unknown, prefix = '', out: Record<string, unknown> = {}) => {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    for (const [k,v] of Object.entries(value as Row)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  } else out[prefix] = value;
  return out;
};
const infer = (path:string, vals:unknown[]) => {
  const lower=path.toLowerCase(), numbers=vals.filter(v=>typeof v==='number').length, strings=vals.filter(v=>typeof v==='string').length;
  if (/date|filed|time|year/.test(lower)) return 'Date / period';
  if (/revenue|profit|income|loss|amount|capital|cash|debt|asset|liabilit|sales|cost|raised|value/.test(lower)) return 'Financial';
  if (/name|company|director|lender|shareholder/.test(lower)) return 'Entity';
  if (/id|number|code/.test(lower)) return 'Identifier';
  if (numbers) return 'Numeric'; if (strings) return 'Text'; return 'Other';
};
const parseDate = (v:unknown):Date|null => {
  if (typeof v!=='string') return null;
  const s=v.trim(); let d=new Date(s);
  if (!Number.isNaN(d.getTime())) return d;
  const m=s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if(m){d=new Date(+m[3],+m[2]-1,+m[1]); return Number.isNaN(d.getTime())?null:d;}
  return null;
};
const collectRows = (v:unknown, path=''): {rows:Row[];path:string}[] => {
  if(Array.isArray(v)) {
    const objects=v.filter(x=>x&&typeof x==='object'&&!Array.isArray(x)) as Row[];
    const result=objects.length?[{rows:objects,path}]:[];
    for(const item of v) if(item&&typeof item==='object'&&!Array.isArray(item)) for(const [k,x] of Object.entries(item)) result.push(...collectRows(x,path?`${path}.${k}`:k));
    return result;
  }
  if(v&&typeof v==='object') return Object.entries(v).flatMap(([k,x])=>collectRows(x,path?`${path}.${k}`:k));
  return [];
};
export function analyze(root:unknown):Analysis {
  const candidates=collectRows(root).sort((a,b)=>b.rows.length-a.rows.length);
  const selected=candidates[0] ?? {rows:[],path:''};
  const rows=selected.rows.slice(0,50_000).map(r=>flatten(r)); const all=rows.flatMap(r=>Object.entries(r).filter(([,v])=>v!==null&&v!==''));
  const paths=[...new Set(all.map(([k])=>k))];
  const fields=paths.map(path=>{const vals=rows.map(r=>r[path]).filter(v=>v!==undefined&&v!==null&&v!=='');return {path,count:vals.length,types:[...new Set(vals.map(v=>Array.isArray(v)?'array':typeof v))],kind:infer(path,vals)};}).sort((a,b)=>a.path.localeCompare(b.path));
  const issues:Issue[]=[]; if(selected.rows.length>rows.length)issues.push({level:'warning',title:'Record processing cap reached',detail:`Only the first ${rows.length.toLocaleString()} records were analyzed. Original JSON is preserved; narrow the input to analyze remaining records.`});const seen=new Set<string>();let duplicates=0;
  rows.forEach((r,i)=>{const normalized=Object.fromEntries(Object.entries(r).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>[k,/date|filed|timestamp/i.test(k)&&parseDate(v)?parseDate(v)!.toISOString().slice(0,10):v]));const fingerprint=JSON.stringify(normalized); if(seen.has(fingerprint)){duplicates++;issues.push({level:'warning',title:'Duplicate record',detail:`Row ${i+1} matches an earlier record after normalizing recognized date formats.`});}else seen.add(fingerprint);});
  const missing=rows.reduce((n,r)=>n+paths.filter(p=>r[p]===undefined||r[p]===null||r[p]==='').length,0);
  if(missing) issues.push({level:'info',title:`${missing} missing values`,detail:'Some discovered fields are empty in one or more records. Original values are preserved.'});
  for(const f of fields) if(f.types.length>1) issues.push({level:'warning',title:`Mixed types in ${f.path}`,detail:`Values use ${f.types.join(' and ')} types; inspect before comparing.`});
  const idFields=fields.filter(f=>/(^|[._-])(id|code|number|no)$/i.test(f.path));
  for(const f of idFields){const identifiers=new Map<string,string>();rows.forEach((r,i)=>{const value=r[f.path];if(value===undefined||value===null||value==='')return;const key=String(value),content=JSON.stringify(Object.fromEntries(Object.entries(r).filter(([k])=>k!==f.path).sort(([a],[b])=>a.localeCompare(b))));if(identifiers.has(key)&&identifiers.get(key)!==content)issues.push({level:'warning',title:`Conflicting records share ${f.path}`,detail:`Identifier ${key} appears with different record content (including row ${i+1}). Review for revisions or identifier reuse.`});else identifiers.set(key,content);});}
  const dates=fields.filter(f=>f.kind==='Date / period').flatMap(f=>rows.map(row=>({path:f.path,date:parseDate(row[f.path]),row})).filter((x):x is {path:string;date:Date;row:Row}=>x.date!==null));
  const financial=fields.filter(f=>f.kind==='Financial'&&rows.some(r=>typeof r[f.path]==='number'));
  for(const f of financial) rows.forEach((r,i)=>{const v=r[f.path];if(typeof v==='number'&&Math.abs(v)>1e12)issues.push({level:'warning',title:'Unusually large financial value',detail:`${f.path} in row ${i+1} is ${v.toLocaleString()}; verify units and source.`,path:f.path});});
  const unitField=fields.find(f=>/unit|currency/i.test(f.path));const units=unitField?[...new Set(rows.map(r=>String(r[unitField.path]??'').trim().toLowerCase()).filter(Boolean))]:[];if(units.length>1)issues.push({level:'info',title:'Multiple reporting units found',detail:`Records use ${units.join(', ')}. Recognized units are scaled for charts; original values remain unchanged.`});
  const periodField=fields.find(f=>/financial.?year|fiscal.?year|period/i.test(f.path));if(periodField&&financial.length){const periods=new Map<string,string>();rows.forEach((r,i)=>{const period=r[periodField.path];if(period===undefined||period===null)return;const values=JSON.stringify(financial.map(f=>r[f.path]??null));const key=String(period);if(periods.has(key)&&periods.get(key)!==values)issues.push({level:'warning',title:`Conflicting financial records for ${key}`,detail:`More than one record has this reporting period with different financial values (including row ${i+1}). Check for revisions or inconsistent filings.`});else periods.set(key,values);});}
  const rootObj=root&&typeof root==='object'?root as Row:{};
  const company=Object.entries(rootObj).find(([k,v])=>/company|entity|business|organization/i.test(k)&&typeof v==='string')?.[1] as string|undefined;
  return {root,rows,fields,issues,company:company??'Company filing dataset',filingsPath:selected.path,duplicates,missing,dates};
}
export function findFinancialSeries(a:Analysis) {
  const fields=a.fields.filter(f=>f.kind==='Financial'&&a.rows.some(r=>typeof r[f.path]==='number'));
  const unitField=a.fields.find(f=>/unit|currency/i.test(f.path));
  const factor=(unit:unknown)=>{const s=String(unit??'').toLowerCase();if(s.includes('crore'))return 10_000_000;if(s.includes('lakh'))return 100_000;if(s.includes('thousand'))return 1_000;return 1;};
  const dateField=a.fields.find(f=>/financial.?year|fiscal.?year|period|year/i.test(f.path));
  return fields.map(f=>({key:f.path, label:f.path.split('.').at(-1)??f.path, data:a.rows.map((r,i)=>{const raw=r[f.path];return {index:i,period:String((dateField&&r[dateField.path])??`Record ${i+1}`),value:typeof raw==='number'?raw*factor(unitField?r[unitField.path]:undefined):null};}).filter(x=>x.value!==null)})).filter(s=>s.data.length);
}
export function pretty(v:unknown){if(v===null||v===undefined||v==='')return 'Not provided';if(typeof v==='object')return JSON.stringify(v);return String(v);}
