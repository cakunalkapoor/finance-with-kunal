import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const code=ts.transpileModule(readFileSync(new URL('../src/lib/economy-view.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const view=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
const history=(count,step=1)=>Array.from({length:count},(_,index)=>({date:new Date(Date.UTC(2026,3-(count-1-index)*step,1)).toISOString().slice(0,7),value:2.2}));
const indicator=(fields={})=>({id:'us-gdp',name:'US GDP Growth',country:'United States',category:'growth',value:2.2,previousValue:2.5,change:-0.3,unit:'% QoQ',period:'Apr 2026',direction:'down',timeSeries:history(fields.id && !fields.id.endsWith('gdp') ? 37 : 13,fields.id && !fields.id.endsWith('gdp') ? 1 : 3),...fields});

test('monthly and daily observations retain their UTC dates',()=>{
  assert.equal(new Date(view.economicTimestamp('2026-09')).toISOString(),'2026-09-01T00:00:00.000Z');
  assert.equal(new Date(view.economicTimestamp('2026-10-17')).toISOString(),'2026-10-17T00:00:00.000Z');
  assert.ok(Number.isNaN(view.economicTimestamp('unavailable')));
});
test('quarter labels use reporting quarters while monthly GDP retains its month',()=>{
  assert.equal(view.economicPeriod(indicator()),'Q2 2026');
  assert.equal(view.economicPeriod(indicator({id:'ca-gdp-monthly',period:'Jul 2026',timeSeries:[{date:'2026-07',value:0}]})),'Jul 2026');
  assert.equal(view.economicObservationLabel(indicator({id:'india-gdp'}),'2026-06'),'Q1 FY2026–27');
  assert.equal(view.economicObservationLabel(indicator({id:'india-gdp'}),'2026-03'),'Q4 FY2025–26');
});
test('rate deltas are percentage points and US GDP remains explicitly annualized',()=>{
  assert.equal(view.economicDeltaUnit(indicator()),'pp');
  assert.equal(view.economicUnit(indicator()),'% QoQ annualized');
  assert.equal(view.economicUnit(indicator({id:'ca-gdp'})),'% QoQ');
  assert.equal(view.economicUnit(indicator({id:'us-tax-receipts',unit:'USD B'})),'USD B annualized');
  assert.equal(view.economicPeriod(indicator({id:'ca-tax-receipts'})),'Q2 2026');
  assert.equal(view.economicDeltaUnit(indicator({id:'china-mfg-pmi',category:'pmi',unit:'Index'})),'pts');
  assert.equal(view.economicDeltaUnit(indicator({id:'us-jobless-claims',unit:'K'})),'K');
});
test('PMI status depends on its level, not just its direction',()=>{
  assert.equal(view.economicStatus(indicator({category:'pmi',value:54.9,direction:'down'})),'Above 50');
  assert.equal(view.economicStatus(indicator({category:'pmi',value:49.9,direction:'up'})),'Below 50');
  assert.equal(view.economicStatus(indicator({category:'pmi',value:50})),'At 50');
});
test('global includes every eligible indicator while country views retain their scope',()=>{
  const rows=[indicator(),indicator({id:'us-payrolls',category:'employment'}),indicator({id:'natural-gas',category:'energy'}),indicator({id:'ca-gdp',country:'Canada'}),indicator({id:'china-mfg-pmi',country:'China',category:'pmi'})];
  assert.deepEqual(view.economyIndicators(rows,'global'),rows);
  assert.deepEqual(view.economyIndicators(rows,'us').map(i=>i.id),['us-gdp','us-payrolls']);
  assert.deepEqual(view.economyIndicators(rows,'canada').map(i=>i.id),['ca-gdp']);
});

test('only Global, US and Canada are coverage choices and source caveats remain intact',()=>{
  assert.equal(view.economyScope('south-korea'),'global');
  assert.equal(view.economyScope('germany'),'global');
  assert.deepEqual(view.ECONOMY_COVERAGE.map(c=>c.id),['global','us','canada']);
  assert.equal(view.economyScope('unrecognised'),'global');
  assert.equal(view.economicObservationLabel(indicator({id:'uk-unemployment',observationLabels:{'2026-07':'Jun–Aug 2026 (3-month average)'}}),'2026-07'),'Jun–Aug 2026 (3-month average)');
  assert.equal(view.economicObservationLabel(indicator({id:'cl-unemployment',observationLabels:{'2026-09':'Jul–Sep 2026 (3-month average)'}}),'2026-09-01'),'Jul–Sep 2026 (3-month average)');
  assert.equal(view.economicObservationLabel(indicator({id:'bd-gdp',observationLabels:{'2026-01':'Jan–Mar 2026 (Q3 FY2025–26)'}}),'2026-01-01'),'Jan–Mar 2026 (Q3 FY2025–26)');
  assert.equal(view.economicPeriod(indicator({id:'de-gdp',observationLabels:{'2026-04':'Q2 2026 (provisional)'}})),'Q2 2026 (provisional)');
});

test('All Economy scopes enforce the minimum history while keeping eligible curves',()=>{
  const file=readFileSync(new URL('../src/lib/site-data.ts',import.meta.url),'utf8');
  const compiled=ts.transpileModule(file,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
  const mod={exports:{}};
  new Function('require','module','exports',compiled)(()=>JSON.parse(readFileSync(new URL('../src/lib/opec-data.json',import.meta.url),'utf8')),mod,mod.exports);
  const original=mod.exports.ECONOMIC_INDICATORS;
  const extra=JSON.parse(readFileSync(new URL('../src/lib/international-economy-data.json',import.meta.url),'utf8')).indicators;
  const emerging=JSON.parse(readFileSync(new URL('../src/lib/emerging-economy-data.json',import.meta.url),'utf8')).indicators;
  const india=JSON.parse(readFileSync(new URL('../src/lib/india-cpi-data.json',import.meta.url),'utf8')).indicators;
  const rows=[...original,...extra,...emerging,...india];
  const counts={global:61,us:12,canada:11};
  const union=new Set();
  for(const coverage of view.ECONOMY_COVERAGE){
    const scoped=view.economyIndicators(rows,coverage.id);
    assert.equal(scoped.length,counts[coverage.id],coverage.id);
    for(const h of view.ECONOMY_HEADLINES[coverage.id])assert(scoped.some(i=>i.id===h.id),coverage.id+' missing '+h.id);
    for(const row of scoped)union.add(row.id);
  }
  assert.equal(union.size,counts.global);
  assert.deepEqual(view.economyIndicators(rows,'global'),rows.filter(view.hasEconomyHistory));
  assert(view.economyIndicators(rows,'global').every(view.hasEconomyHistory));
  assert.deepEqual(view.economyIndicators(rows,'global').filter(row=>row.country==='Mexico').map(row=>row.id),['mx-gdp']);
  assert(view.economyIndicators(rows,'global').some(row=>row.id==='india-cpi' && row.category==='inflation'));
  for (const id of ['bd-cpi', 'cl-cpi', 'us-mfg-pmi', 'us-services-pmi', 'ca-mfg-pmi', 'ca-services-pmi',
    'india-mfg-pmi', 'india-services-pmi', 'taiwan-mfg-pmi', 'south-korea-mfg-pmi']) {
    assert(union.has(id), `Missing chart with sufficient history: ${id}`);
  }
  const categories=new Set(view.economyCategories('global').map(c=>c.id));
  assert.deepEqual([...categories],['pmi','growth','employment','inflation','rates','energy']);
  for(const scope of ['us','canada']) {
    const countryCategories=view.economyCategories(scope);
    for(const id of ['consumption','trade','fiscal'])assert(countryCategories.some(c=>c.id===id),scope+' missing '+id);
  }
  for(const scope of ['global','us','canada'])assert.equal(view.economyCategories(scope).find(c=>c.id==='inflation').label,'Inflation');
  const curves=mod.exports.YIELD_CURVES;
  assert.equal(view.economyCurves(curves,'global').length,2);
  assert.deepEqual(view.economyCurves(curves,'us').map(c=>c.country),['United States']);
  assert.deepEqual(view.economyCurves(curves,'canada').map(c=>c.country),['Canada']);
  assert.equal(new Set(curves.map(view.economyCurveId)).size,2);
  assert(curves.every(c=>view.economyCurveId(c).startsWith('yield-curve-')));
});

test('three full years require sufficient dated observations rather than two distant endpoints',()=>{
  assert.equal(view.hasEconomyHistory(indicator({timeSeries:history(36)})),false);
  assert.equal(view.hasEconomyHistory(indicator({timeSeries:history(37)})),true);
  assert.equal(view.hasEconomyHistory(indicator({timeSeries:history(13,3)})),true);
  assert.equal(view.hasEconomyHistory(indicator({timeSeries:history(12,3)})),false);
  assert.equal(view.hasEconomyHistory(indicator({id:'china-mfg-pmi',category:'pmi',timeSeries:history(13,3)})),false);
  assert.equal(view.hasEconomyHistory(indicator({timeSeries:[history(37)[0],history(37).at(-1)]})),false);
});
test('the US annual CPI chart can show three years with the two documented shutdown gaps',()=>{
  const timeSeries=Array.from({length:37},(_,index)=>({
    date:new Date(Date.UTC(2023,10+index,1)).toISOString().slice(0,7),
    value:2,
  })).filter(point=>!['2025-10','2026-10'].includes(point.date));
  assert.equal(timeSeries.length,35);
  assert.equal(view.hasEconomyHistory({id:'us-cpi',timeSeries}),true);
  assert.equal(view.hasEconomyHistory({id:'ca-cpi',timeSeries}),false);
  assert.equal(view.hasEconomyHistory({id:'us-cpi',timeSeries:timeSeries.filter(point=>point.date!=='2024-02')}),false);
});
test('duplicates, invalid values and insufficient recent coverage cannot qualify a history',()=>{
  const points=history(37);
  assert.equal(view.hasEconomyHistory(indicator({timeSeries:[...points.slice(0,-1),points[0]]})),false);
  assert.equal(view.hasEconomyHistory(indicator({timeSeries:points.map((point,index)=>index===3?{...point,value:NaN}:point)})),false);
  assert.equal(view.hasEconomyHistory(indicator({timeSeries:[...history(100).slice(0,40),...points.slice(-3)]})),false);
  const oneUnpublishedMonth=points.filter((_,index)=>index!==20);
  assert.equal(view.hasEconomyHistory(indicator({timeSeries:oneUnpublishedMonth})),true);
  assert.equal(oneUnpublishedMonth.length,36);
});

test('measurement changes split chart history without adding or dropping observations',()=>{
  const row=JSON.parse(readFileSync(new URL('../src/lib/india-cpi-data.json',import.meta.url),'utf8')).indicators[0];
  const segments=view.economicHistorySegments(row);
  assert.equal(segments.length,2);
  assert(segments[0].every(point=>point.date<'2026-01'));
  assert(segments[1].every(point=>point.date>='2026-01'));
  assert.deepEqual(segments.flat(),row.timeSeries);
  assert.equal(view.economicHistorySegments(row,row.timeSeries.filter(point=>point.date>='2026-01')).length,1);
  assert.equal(view.economicHistorySegments(indicator()).length,1);
  assert(view.hasEconomyHistory(row));
});
