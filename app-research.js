/* Sourced research supplement; leaves inherited datasets intact. */
(function(){
"use strict";
const pack=window.HUB_RESEARCH_V3;
if(!pack)return;
const d=()=>pack.domainData[currentDomain];
const e=s=>esc(String(s??""));
const link=(url,label="Original source")=>'<a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(label)+' ↗</a>';
const num=v=>new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(v);
const role=()=>d()?.roles[Object.keys(BUSINESS_ROLES).indexOf(currentBusinessRole)];
const names={"company-profiles":"Company Profiles","news-alerts":"News & Alerts","product-portfolio":"Product & Portfolio","ma-partnerships":"M&A & Partnerships","social-digital":"Social & Digital","strategy-positioning":"Strategy & Positioning","conference-kol":"Conference & KOL","voc":"Voice of Customer","expert-interviews":"Voice of Experts","quant-surveys":"Survey Analytics"};
function heading(title,sub){return '<div class="section-head"><div><h2>'+e(title)+'</h2><p>'+e(sub)+'</p></div></div>'}
function fact(f){return '<article class="research-fact"><span class="research-tag">'+e(f.kind)+'</span><strong class="research-value">'+e(f.value)+'</strong><h3>'+e(f.title)+'</h3><p>'+e(f.detail)+'</p><footer>'+e(f.date)+' · '+link(f.url)+'</footer></article>'}
function series(s){
 const a=s.values,first=a[0],last=a[a.length-1],max=Math.max(...a.map(x=>x.value)),growth=(last.value/first.value-1)*100,cagr=(Math.pow(last.value/first.value,1/(last.year-first.year))-1)*100;
 const pct=x=>(x>=0?"+":"")+x.toFixed(1)+"%";
 return '<article class="hub-card hub-research-series"><h3>'+e(s.title)+'</h3><p class="hub-meta">'+e(s.unit)+' · Reported financial years '+first.year+'–'+last.year+'</p><div class="research-statline"><div><span>Latest annual value</span><strong>'+num(last.value)+'</strong></div><div><span>Period change</span><strong>'+pct(growth)+'</strong></div><div><span>Annualized change</span><strong>'+pct(cagr)+'</strong></div></div><div class="research-bars" role="img" aria-label="'+e(s.title+": "+a.map(x=>x.year+" "+num(x.value)+" "+s.unit).join("; "))+'">'+a.map((v,i)=>'<div class="research-bar-row"><span>'+v.year+'</span><div class="research-bar-track"><i style="width:'+Math.max(0,v.value/max*100).toFixed(2)+'%"></i></div><strong>'+num(v.value)+'</strong><small>'+ (i===0?'—':pct((v.value/a[i-1].value-1)*100))+'</small></div>').join("")+'</div><p class="hub-meta">Bars start at zero. Last column: year-on-year change.</p><p class="research-scope">'+e(s.scope)+'</p><details class="research-detail"><summary>Annual values and source traceability</summary><div class="research-table-wrap"><table><thead><tr><th>Financial year</th><th>'+e(s.unit)+'</th><th>Source</th></tr></thead><tbody>'+a.map(v=>'<tr><td>'+v.year+'</td><td>'+num(v.value)+'</td><td>'+link(v.url,"Filing")+'</td></tr>').join("")+'</tbody></table></div></details></article>';
}
function historyPanel(){
 const x=d();if(!x)return "";
 return '<div class="exec-tab-panel hub-historical" data-tab="historical"><section class="section">'+heading("Reported historical benchmarks","2021–2025 completed financial years where comparable figures are available. 2026 interim results are shown separately.")+'<div class="hub-card research-brief"><span class="research-tag">Analyst interpretation</span><h3>'+e(x.headline)+'</h3><p>These are selected company or business-level indicators, not total market size, competitor market shares or industry growth rates.</p></div><div class="research-grid">'+x.history.map(series).join("")+'</div><div class="hub-actions"><button class="hub-button primary" onclick="hubDownloadHistory()">Download historical data CSV</button></div></section><section class="section">'+heading("2026 interim and public-source context","Reporting periods, population definitions and business scopes are retained. No full-year 2026 estimate is extrapolated.")+'<div class="research-grid">'+[x.interim,...x.facts].map(fact).join("")+'</div></section></div>';
}
window.hubDownloadHistory=function(){
 const x=d();if(!x)return;const csv=rows=>rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
 const rows=[["Domain","Company","Metric","Financial year","Value","Unit","Scope","Source URL"],...x.history.flatMap(s=>s.values.map(v=>[currentDomain,x.company,s.title,v.year,v.value,s.unit,s.scope,v.url]))];
 const url=URL.createObjectURL(new Blob(["\uFEFF"+csv(rows)],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="medtech-reported-history-"+currentDomain.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
};
window.hubOpenHistory=function(){navigate("industry");showExecutiveTab("historical")};
const oldIndustry=renderIndustryOverview;
renderIndustryOverview=function(){
 oldIndustry();const p=$("pageContent"),tabs=p.querySelector(".exec-tabs");
 if(!d()||!tabs||p.querySelector(".hub-historical"))return;
 const b=document.createElement("button");b.type="button";b.className="exec-tab";b.dataset.tab="historical";b.textContent="Historical benchmarks";b.onclick=()=>showExecutiveTab("historical");tabs.append(b);
 const panels=p.querySelectorAll(".exec-tab-panel");if(panels.length)panels[panels.length-1].insertAdjacentHTML("afterend",historyPanel());
 else tabs.insertAdjacentHTML("afterend",historyPanel());
 // Make verified history immediately discoverable; preserve the other industry tabs.
 const active=activeExecutiveTab||"overview";p.querySelectorAll(".exec-tab,.exec-tab-panel").forEach(v=>v.classList.toggle("active",v.dataset.tab===active));
};
function modulePanel(id){
 const x=d(),m=x?.modules[id];if(!m)return "";
 const isPMR=["voc","expert-interviews","quant-surveys"].includes(id);
 return '<section class="section hub-research-module" data-research-module="'+e(id)+'">'+heading(isPMR?"Evidence-informed research design":"Domain-specific research intelligence",names[id]+" · "+currentDomain+" · Selected public sources reviewed "+pack.checkedDate)+'<div class="hub-card research-brief"><span class="research-tag">'+(isPMR?"Proposed primary research · not conducted":"Analyst interpretation · validation required")+'</span><h3>'+e(m.insight)+'</h3><div class="research-steps"><article><span>01 · CONTEXT</span><h4>'+(isPMR?"Research rationale":"Interpretation")+'</h4><p>'+e(m.analysis)+'</p></article><article><span>02 · '+(isPMR?"DESIGN":"VALIDATE")+'</span><h4>'+(isPMR?"Proposed research approach":"What to investigate next")+'</h4><p>'+e(m.next)+'</p></article><article><span>03 · DECISION</span><h4>Evidence and measurement</h4><p>'+(isPMR?"Do not report responses or percentages until genuine fieldwork is completed.":"Compare scope, dates and definitions before interpreting the signal.")+'</p><p class="research-scope">'+e(role()?.kpi||"Source, date, scope and comparable denominator")+'</p></article></div><div class="hub-actions">'+link(m.source,"Supporting public context")+'<button class="hub-button" onclick="navigate(\'decisions\')">Role-specific decision lens</button></div></div></section>';
}
function addModule(id){const p=$("pageContent");if(!p||p.querySelector(".hub-research-module"))return;const html=modulePanel(id);if(!html)return;const head=p.querySelector(".page-heading,.page-header,.hub-page-title,.section-head");if(head&&head.parentElement===p)head.insertAdjacentHTML("afterend",html);else p.insertAdjacentHTML("afterbegin",html)}
const oldCI=renderCIIntelligence;renderCIIntelligence=function(id){const v=oldCI(id);addModule(id);return v};
const oldCP=renderCompanyProfilesPage;renderCompanyProfilesPage=function(){const v=oldCP();addModule("company-profiles");return v};
const oldVOC=renderVOCPage;renderVOCPage=function(){const v=oldVOC();addModule("voc");return v};
const oldExpert=renderExpertPage;renderExpertPage=function(){const v=oldExpert();addModule("expert-interviews");return v};
const oldQuant=renderQuantPage;renderQuantPage=function(){const v=oldQuant();addModule("quant-surveys");return v};
const oldPMR=renderPMRIntelligence;renderPMRIntelligence=function(id){const v=oldPMR(id);addModule(id);return v};
const oldHome=renderExecutiveHub;renderExecutiveHub=function(){
 const v=oldHome(),p=$("pageContent"),x=d();if(!x||p.querySelector(".hub-research-home"))return v;
 const card='<section class="section hub-research-home">'+heading("Research coverage & decision readiness","Public disclosures, analyst synthesis and proposed validation are separate evidence layers.")+'<div class="research-grid"><article class="hub-card research-brief"><span class="research-tag">Reported history</span><h3>'+x.history.length+' financial series · '+x.history.reduce((n,s)=>n+s.values.length,0)+' observations</h3><p>'+e(x.company)+' · completed years and separate 2026 context.</p><button class="hub-button" onclick="hubOpenHistory()">Explore historical benchmarks</button></article><article class="hub-card research-brief"><span class="research-tag">Business-function perspective</span><h3>'+e(window.hubIsOverall?.()?"Five decision lenses":role()?.headline||"Your decision lens")+'</h3><p>'+e(window.hubIsOverall?.()?"Review questions and proposed measures across all five teams.":role()?.question||"Validate the available evidence.")+'</p><button class="hub-button" onclick="navigate(\'decisions\')">Review decisions & measures</button></article></div></section>';
 p.insertAdjacentHTML("beforeend",card);return v;
};
window.hubResearchEvidence=function(){
 const x=d();if(!x)return [];
 const out=[x.interim,...x.facts].map(f=>({govRoute:"industry",title:f.title,detail:f.value+" — "+f.detail,date:f.date,url:f.url,source:f.kind,company:x.company,layer:"Public sources"}));
 x.history.forEach(s=>s.values.forEach(v=>out.push({govRoute:"industry",title:s.title+" — FY"+v.year,detail:num(v.value)+" "+s.unit+". "+s.scope,date:"FY"+v.year,url:v.url,company:x.company,source:"Reported annual financial disclosure",layer:"Public sources"})));
 Object.entries(x.modules).forEach(([id,m])=>{if(!window.hubIsOverall?.()&&typeof window.hubScopeAllows==="function"&&!window.hubScopeAllows(["voc","expert-interviews","quant-surveys"].includes(id)?"pmr":"ci",id))return;out.push({govRoute:(["voc","expert-interviews","quant-surveys"].includes(id)?"pmr/":"ci/")+id,title:names[id]+": "+m.insight,detail:m.analysis+" Next: "+m.next,date:pack.checkedDate,url:m.source,source:"Analyst synthesis / proposed research",layer:"Analyst synthesis"})});
 return out;
};
window.hubResearchProjectAgenda=function(){
 const x=d();if(!x)return "";
 return '<section class="section research-agenda">'+heading("Proposed domain research agenda","Not commissioned or conducted. These studies have no assigned owners, dates or completion status.")+'<div class="research-grid">'+["voc","expert-interviews","quant-surveys"].map(id=>'<article class="hub-card"><span class="research-tag">Proposed</span><h3>'+e(names[id])+'</h3><p>'+e(x.modules[id].insight)+'</p><button class="hub-button" onclick="navigate(\'pmr\',\''+id+'\')">View proposed design</button></article>').join("")+'</div></section>'
};
window.hubResearchReports=function(){
 const x=d();if(!x)return "";
 return '<section class="section research-output">'+heading("Available public research outputs","Download the actual reported historical data used in the dashboard, or inspect the underlying source register.")+'<div class="hub-card research-brief"><span class="research-tag">Source-linked dataset</span><h3>Historical financial benchmarks · '+e(currentDomain)+'</h3><p>'+x.history.reduce((n,s)=>n+s.values.length,0)+' financial-year observations across '+x.history.length+' series; source URLs, units and metric scope included.</p><div class="hub-actions"><button class="hub-button primary" onclick="hubDownloadHistory()">Download CSV</button><button class="hub-button" onclick="hubOpenHistory()">View charts</button><button class="hub-button" onclick="navigate(\'repository\')">Source register</button></div></div></section>';
};
const oldDocs=repoDomainDocs;repoDomainDocs=function(){
 const docs=oldDocs(),seen=new Set(docs.map(o=>o.url).filter(Boolean)),x=d();if(!x)return docs;
 const sources=[...x.sources,...[x.interim,...x.facts].map(f=>({title:f.title,url:f.url,date:f.date,kind:f.kind})),...Object.values(x.modules).map(m=>({title:"Supporting research context",url:m.source,date:pack.checkedDate,kind:"Public source"}))];
 sources.forEach((s,i)=>{if(!s.url||seen.has(s.url))return;seen.add(s.url);docs.push({id:"reviewed-source-"+i,title:s.title,type:"External source",workstream:"Industry Overview",source:s.kind,date:s.date,owner:"External publisher",format:"Web",status:"Linked",description:"Selected public source reviewed "+pack.checkedDate+". Inspect original publication for scope and reporting period.",url:s.url})});return docs
};
// Align the financial series in profiles where the exact group-level disclosure matches the new series.
for(const [domain,x] of Object.entries(pack.domainData)){
 if(!["Eye Health","Diabetes Monitoring & Blood Glucose Monitoring","Clinical laboratory services"].includes(domain))continue;
 const profile=window.COMPANY_PROFILES?.[domain]?.find(p=>p.name===x.company);
 if(profile?.financials){profile.financials.revenueSeries=x.history[0].values.map(v=>({year:String(v.year),value:v.value/1000}));profile.financials.seriesNote=x.history[0].scope;}
}
// Add only additional, dated public developments not already in the inherited feeds.
const signals=[
 ["Immunodiagnostics",2,"Thermo Fisher Scientific","Partnership, M&A","M&A"],
 ["Diabetes Monitoring & Blood Glucose Monitoring",1,"Dexcom","Product & Services","Regulatory Milestone"],
 ["Eye Health",2,"Alcon","Partnership, M&A","M&A"],
 ["Orthopedics & Sports medicine",0,"AAOS","Clinical, R&D","Registry publication"]
];
signals.forEach(([domain,i,company,theme,milestone])=>{
 const x=pack.domainData[domain],f=x?.facts[i];if(!f||!/^\d{4}-\d{2}-\d{2}$/.test(f.date))return;
 const raw=Object.entries(DOMAIN_NAME_MAP).find(([a,b])=>b===domain&&window.MEDTECH_REFRESH?.[a])?.[0]||domain;
 const refresh=window.MEDTECH_REFRESH?.[raw],news=window.CI_NEWS_RESEARCH?.[domain];
 if(!refresh||!Array.isArray(news))return;
 const match=n=>n.url===f.url||n.title?.toLowerCase()===f.title.toLowerCase();
 if([...refresh.signals,...news].some(match))return;
 const n={date:f.date,company,theme,title:f.title,summary:f.value+" — "+f.detail,url:f.url,milestone,sourceType:f.kind,source:company,revenue:""};
 refresh.signals.push(n);news.push(n);
});
const oldRender=renderCurrentPage;
renderCurrentPage=function(){
 const v=oldRender();
 if(currentPage.type==="methodology"&&!$("pageContent").querySelector(".research-methodology"))$("pageContent").insertAdjacentHTML("beforeend",'<section class="section research-methodology">'+heading("Selected public-source review · "+pack.checkedDate,"Supplement to the inherited December 3 intelligence snapshot.")+'<div class="hub-card research-brief"><p>Six domains, five business functions, ten CI/PMR modules per domain. Financial series use reported 2021–2025 years when comparable; a three-year immunodiagnostics series is retained where earlier comparable figures were not verified. Interim 2026 results are separate, not extrapolated. Reported company indicators are not market shares. Proposed studies and analyst interpretations are not observed findings.</p><p>All figures have original source URLs. Selected sources were reviewed; this is not a complete verification of all inherited data or an exhaustive market census.</p><button class="hub-button" onclick="navigate(\'repository\')">Review source register</button></div></section>');
 return v;
};
// If the browser restored a prior session before this adapter was loaded, rerender once.
if(!$("appScreen").classList.contains("hidden"))renderCurrentPage();
})();