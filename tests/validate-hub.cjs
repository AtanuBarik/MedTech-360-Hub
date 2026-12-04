const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const html=fs.readFileSync('index.html','utf8');
const scripts=[...html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)].map(x=>x[1]);
const styles=[...html.matchAll(/<link rel="stylesheet" href="([^"?]+)(?:\?[^"]*)?"/g)].map(x=>x[1]);
assert.equal(scripts.length,45);
assert.equal(styles.length,9);
for(const p of [...scripts,...styles])assert.ok(fs.existsSync(p),p);
for(const p of scripts)execFileSync(process.execPath,['--check',p],{stdio:'inherit'});
const ctx=vm.createContext({console});
ctx.window=ctx;
for(const p of scripts.filter(x=>x.startsWith('data-')))vm.runInContext(fs.readFileSync(p,'utf8'),ctx,{filename:p});
assert.equal(Object.keys(ctx.DOMAIN_DATA).length,6);
assert.equal(Object.keys(ctx.MEDTECH_REFRESH).length,6);
assert.equal(ctx.MEDTECH_RESEARCH_AS_OF,'2026-12-03');
assert.ok(Number.isFinite(Date.parse(ctx.MEDTECH_LAST_REFRESHED_AT)));
assert.ok(ctx.CI_SUBSEGMENTS.length>=7);
assert.ok(ctx.PMR_SUBSEGMENTS.length>=3);
for(const [domain,refresh] of Object.entries(ctx.MEDTECH_REFRESH)){
 assert.ok(refresh.signals.length>0,domain+' signals');
 assert.equal(Object.keys(refresh.byRole).length,5,domain+' roles');
}
for(const id of ['hubGovernance','hubResize','hubCollapse','hubOverall','onboardOverall','loadingScreen','sideUserName','hubExportTiles','contextTeam','contextDomain','contextAccess','hubNextRefresh','hubContentWidth','hubName','hubSidebar','hubMenu','pageContent','medtechLastRefreshed'])assert.ok(html.includes('id="'+id+'"'),id);
console.log('Asset presence, JavaScript syntax, data initialization, six-domain/five-role research coverage and UI hooks passed.');
assert.ok(!html.includes('id="roleDomainSelect"'));assert.ok(html.includes('app-workspace.js'));

const review=ctx.HUB_RESEARCH_V3;assert.equal(review.checkedDate,'2026-12-04');const domains=Object.values(review.domainData);assert.equal(domains.length,6);assert.equal(domains.flatMap(x=>x.history).length,12);assert.equal(domains.flatMap(x=>x.history).flatMap(s=>s.values).length,58);for(const x of domains){assert.equal(x.roles.length,5);assert.equal(Object.keys(x.modules).length,10);assert.ok(x.interim.url.startsWith('https://'));for(const s of x.history){assert.ok([3,5].includes(s.values.length));for(const v of s.values){assert.ok(Number.isFinite(v.value)&&v.value>=0&&v.url.startsWith('https://'));assert.ok(v.year>=2021&&v.year<=2025)}}for(const m of Object.values(x.modules))assert.ok(m.insight&&m.analysis&&m.next&&m.source.startsWith('https://'));}console.log('Sourced research supplement: 6 domains, 30 role lenses, 60 module analyses, 12 series and 58 observations verified.');

assert.equal(Object.keys(ctx.HUB_QUAL_CASES).length,6);
assert.equal(Object.values(ctx.HUB_QUAL_CASES).flat().length,36);
assert.equal(Object.keys(ctx.HUB_CONFERENCES).length,6);
assert.equal(Object.values(ctx.HUB_CONFERENCES).flat().length,10);
for(const e of Object.values(ctx.HUB_CONFERENCES).flat()){assert.ok(e.url.startsWith('https://'));assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(e.start));assert.ok(e.end>=e.start)}
assert.ok(Number.isFinite(Date.parse(ctx.HUB_REFRESH_META.lastUpdated)));
assert.equal(ctx.HUB_REFRESH_META.schedule,'Monday 00:00 UTC');
console.log('Conference, synthetic research and refresh metadata validated.');

require('./governance-model.cjs');

const pmr=ctx.HUB_PMR_STUDIES;assert.equal(pmr.definitions.length,14);assert.equal(ctx.PMR_SUBSEGMENTS.length,17);assert.equal(Object.keys(pmr.domainData).length,6);for(const [domain,studies] of Object.entries(pmr.domainData)){const aliases=vm.runInNewContext(fs.readFileSync('app-core.js','utf8').split('const BUSINESS_ROLES')[0]+'\nDOMAIN_NAME_MAP');assert.ok(Object.keys(ctx.DOMAIN_DATA).some(name=>(aliases[name]||name)===domain),domain);assert.equal(Object.keys(studies).length,14);for(const d of pmr.definitions){assert.ok(d.source[1].startsWith('https://'));assert.equal(studies[d.id].length,3);for(const row of studies[d.id]){assert.ok(row.synthetic&&row.persona&&row.setting&&row.theme&&row.perspective&&row.action);if(d.fields){assert.equal(d.fields.length,3);assert.equal(row.details.length,3);assert.ok(row.details.every(v=>typeof v==='string'&&v.length>2));}if(d.id==='csat'||d.id==='nps'){assert.equal(row.state.length,2);assert.ok(row.state.every(v=>Number.isInteger(v)&&v>=(d.id==='csat'?1:0)&&v<=(d.id==='csat'?5:10)))}}}}console.log('Fourteen specialized PMR modules, six domains, 252 fictional cases and rating bounds validated.');

assert.equal(Object.values(pmr.domainData).flatMap(d=>Object.values(d)).flat().length,252);assert.equal(new Set(pmr.definitions.map(d=>d.id)).size,14);
