
/* Quest-inspired experience adapter. All research content remains MedTech-360 data. */
(function(){
"use strict";
const HUB_SESSION="medtech360Hub-session-v1";
const ROLE_PRIORITY={
 "Executive Leadership Team":[["ci","news-alerts"],["ci","company-profiles"],["pmr","voc"]],
 "Product & Portfolio Management Team":[["ci","product-portfolio"],["pmr","voc"],["pmr","quant-surveys"]],
 "Marketing, Branding & Commercial Excellence Team":[["ci","strategy-positioning"],["ci","social-digital"],["pmr","quant-surveys"]],
 "Strategy & Business Development Team":[["ci","ma-partnerships"],["ci","company-profiles"],["ci","news-alerts"]],
 "Medical & Clinical Affairs, R&D & Innovation Team":[["ci","conference-kol"],["pmr","expert-interviews"],["ci","product-portfolio"]]
};
const ROUTES={insights:"Insights Engine",decisions:"Decisions & Opportunities",control:"Control Center",projects:"Project Tracker",reports:"Reports & Deliverables",methodology:"Methodology & Audit",search:"Search intelligence"};
const old={initialize:initializeApp,render:renderCurrentPage,role:goRoleSelection,choose:chooseAccessType,logout:logout,domain:switchDomain,upload:handleRepositoryUpload,connect:toggleRepositoryConnector,access:handleAccessAction};
const read=()=>{try{return JSON.parse(sessionStorage.getItem(HUB_SESSION)||"null")}catch{return null}};
let session=read()||{},queryState={question:"",layer:"Public sources",from:"",to:"",mode:"Decision brief"},queryResult=[],lastSearch="",saved={};
let trackerFilter="All statuses",trackerTerm="",reportTerm="",controlTerm="",decisionNotes={};
const currentKey=()=>currentDomain+"|"+currentBusinessRole;
function saveSession(){try{sessionStorage.setItem(HUB_SESSION,JSON.stringify(session))}catch{}}
const safeText=s=>esc(s??"");
const safeUrl=url=>{try{const u=new URL(url);return u.protocol==="https:"||u.protocol==="http:"?u.href:""}catch{return ""}};
const srcLink=(url,label)=>safeUrl(url)?'<a href="'+esc(safeUrl(url))+'" target="_blank" rel="noopener noreferrer">'+esc(label||"Open source")+" ↗</a>":"";
const goButton=(t,id,label)=>'<button type="button" class="hub-button" onclick="navigate(\''+t+'\''+(id?",'"+id+"'":"") +')">'+esc(label)+'</button>';
const projectRows=()=>((window.PMR_DEMO_DATA||{})[currentDomain]?.projects||[]);
const refresh=()=>window.MEDTECH_REFRESH?.[currentDomain]||Object.entries(DOMAIN_NAME_MAP).map(([a,b])=>b===currentDomain?window.MEDTECH_REFRESH?.[a]:null).find(Boolean)||{};
const roleBrief=()=>refresh().byRole?.[currentBusinessRole]||null;
function pageTitle(title,desc){$("breadcrumbSmall").textContent="MedTech 360 Hub / "+title;$("breadcrumbTitle").textContent=currentDomain+" — "+title;return '<div class="hub-page-title"><div class="hub-eyebrow">'+esc(businessRoleConfig().short)+'</div><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p></div>'}
function empty(message){return '<div class="hub-empty">'+esc(message)+'</div>'}
function note(message,demo=false){return '<div class="hub-banner'+(demo?' hub-warning':'')+'">'+esc(message)+'</div>'}
function section(label,body){return '<section class="section"><div class="hub-result-head"><h2>'+esc(label)+'</h2></div>'+body+'</section>'}
function badge(layer){return '<span class="hub-badge'+(layer==="Illustrative PMR"?' demo':'')+'">'+esc(layer)+'</span>'}
function renderRecord(n,actions=""){return '<article class="hub-card"><div class="hub-actions">'+badge(n.layer)+'<span class="hub-meta">'+esc([n.date,n.company].filter(Boolean).join(" · "))+'</span></div><h3 style="margin-top:10px">'+esc(n.title)+'</h3><p>'+esc(n.detail)+'</p><p class="hub-meta">'+esc(n.source||"MedTech-360 research snapshot")+'</p><div class="hub-actions">'+srcLink(n.url,"Open original source")+actions+'</div></article>'}
function evidence(){
 const out=[],seen=new Set(),r=refresh(),ev=window.DOMAIN_EVIDENCE?.[currentDomain]||{},en=window.DOMAIN_ENRICHMENT?.[currentDomain]||{};
 function add(n){if(!n.title||!n.detail)return;const k=n.layer+"|"+n.title+"|"+n.url;if(seen.has(k))return;seen.add(k);out.push(n)}
 (r.signals||[]).forEach(n=>add({title:n.title,detail:n.summary,date:n.date,company:n.company,theme:n.theme,url:n.url,source:n.source||n.sourceType,layer:"Public sources"}));
 (window.CI_NEWS_RESEARCH?.[currentDomain]||[]).forEach(n=>add({title:n.title,detail:n.summary||n.detail,date:n.date,company:n.company,theme:n.theme,url:n.url,source:n.source,layer:"Public sources"}));
 (ev.sources||[]).forEach(n=>add({title:n.title,detail:n.fact||"Supporting source listed by the MedTech-360 research dataset.",date:n.date,url:n.url,source:n.title,layer:"Public sources"}));
 (en.sources||[]).forEach(n=>{if(n.fact)add({title:n.title,detail:n.fact,date:n.date,url:n.url,source:n.title,layer:"Public sources"})});
 (ev.facts||[]).forEach(n=>{const s=(ev.sources||[])[n.source];add({title:n.label,detail:String(n.value)+" — "+(n.note||""),date:s?.date,url:s?.url,source:s?.title,layer:"Public sources"})});
 const rb=roleBrief();if(rb)add({title:rb[0],detail:rb[1]+" Research question: "+rb[2],source:"Analyst interpretation and proposed validation — not a finding",date:window.MEDTECH_RESEARCH_AS_OF,layer:"Analyst synthesis"});
 if(r.research)add({title:"Primary research priorities",detail:r.research,source:"MedTech-360 research hypotheses",date:window.MEDTECH_RESEARCH_AS_OF,layer:"Analyst synthesis"});
 projectRows().forEach(n=>add({title:n.name,detail:n.purpose+" Status: "+n.status+"; method: "+n.method+"; synthetic n="+n.sample+".",date:n.end||n.period,source:"Synthetic PMR project portfolio",layer:"Illustrative PMR"}));
 const demo=window.PMR_DEMO_DATA?.[currentDomain];
 (demo?.v2?.expertFeed||[]).forEach(n=>add({title:n.expert+" — "+n.theme,detail:n.insight,source:"Synthetic expert perspective; not an actual interview",layer:"Illustrative PMR"}));
 (demo?.v2?.quantNarratives||[]).forEach((n,i)=>add({title:"Illustrative survey narrative "+(i+1),detail:n,source:"Synthetic survey data; not an actual finding",layer:"Illustrative PMR"}));
 return out;
}
function tokens(value){return Array.from(new Set(String(value).toLowerCase().match(/[a-z0-9]{3,}/g)||[])).filter(x=>!["what","which","with","from","about","show","find","the","for","and","are","how","our","does","can","should","that","this","current","give","tell"].includes(x))}
function rank(q,layer="All evidence",from="",to=""){const ts=tokens(q);if(!ts.length)return [];return evidence().filter(n=>{
 if(layer!=="All evidence"&&n.layer!==layer)return false;
 if(from||to){if(!/^\d{4}-\d{2}-\d{2}$/.test(n.date||""))return false;if(from&&n.date<from||to&&n.date>to)return false}
 return true;
 }).map(n=>{const body=(n.title+" "+n.detail+" "+(n.company||"")+" "+(n.theme||"")).toLowerCase();const title=n.title.toLowerCase();const score=ts.reduce((s,t)=>s+(title.includes(t)?4:0)+(body.includes(t)?1:0),0);return {n,score}}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||String(b.n.date||"").localeCompare(String(a.n.date||""))).map(x=>x.n)}
function hubDownload(filename,text,type="text/plain"){const blob=new Blob([text],{type});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const csvCell=value=>{let s=String(value??"");if(/^[\s]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
function csv(rows){return rows.map(row=>row.map(csvCell).join(",")).join("\r\n")}
function renderInsights(){
 const r=roleBrief();const questions=[r?.[2],...(typeof execDaily==="function"?(execDaily().questions||[]):[])].filter(x=>typeof x==="string").slice(0,3);
 $("pageContent").innerHTML=pageTitle("Insights Engine","Search the selected domain's imported evidence and distinguish public disclosures, analyst interpretation and demo PMR.")+note("Local keyword retrieval, not a live LLM or enterprise RAG connection. No real client files or credentials should be entered.")+
 '<section class="hub-card"><h2>Ask your role-aware intelligence assistant</h2><form id="hubAskForm" class="hub-form"><label class="hub-field hub-full">Business question<textarea id="hubQuestion" placeholder="Ask a question about competitors, clinical evidence, market dynamics or customer needs...">'+esc(queryState.question)+'</textarea></label><label class="hub-field">Evidence layer<select id="hubLayer">'+["Public sources","Analyst synthesis","Illustrative PMR","All evidence"].map(x=>'<option'+(x===queryState.layer?' selected':'')+'>'+x+'</option>').join("")+'</select></label><label class="hub-field">From date<input id="hubFrom" type="date" value="'+esc(queryState.from)+'"></label><label class="hub-field">To date<input id="hubTo" type="date" value="'+esc(queryState.to)+'"></label><label class="hub-field">Response mode<select id="hubResponseMode">'+["Decision brief","Source list"].map(x=>'<option'+(x===queryState.mode?' selected':'')+'>'+x+'</option>').join("")+'</select></label><button class="hub-button primary" type="submit">Find evidence</button></form><p class="hub-meta">Date filters include only records with exact ISO dates. Synthetic PMR is off by default. Search matches keywords, not semantic reasoning.</p><div class="hub-actions" id="hubQuestions"></div></section><div id="hubAnswer" class="section"></div>';
 const prompt=$("hubQuestions");questions.forEach(q=>{const b=document.createElement("button");b.type="button";b.className="hub-button";b.textContent=q;b.onclick=()=>{$("hubQuestion").value=q;$("hubQuestion").focus()};prompt.append(b)});
 $("hubAskForm").onsubmit=e=>{e.preventDefault();queryState={question:$("hubQuestion").value.trim(),layer:$("hubLayer").value,from:$("hubFrom").value,to:$("hubTo").value,mode:$("hubResponseMode").value};if(!queryState.question){showToast("Enter a question first.");return}if(queryState.from&&queryState.to&&queryState.from>queryState.to){showToast("Choose a valid date range.");return}queryResult=rank(queryState.question,queryState.layer,queryState.from,queryState.to).slice(0,12);showAnswer()};
 if(queryState.question)showAnswer();
}
function showAnswer(){const box=$("hubAnswer");if(!box)return;const matches=queryResult;if(!matches.length){box.innerHTML=empty("No matching evidence for this query and filter. Broaden the keywords or date range, or commission primary research to close the gap.");return}
 const rb=roleBrief(),lead=queryState.mode==="Decision brief"?'<div class="hub-card"><h3>Decision context</h3><p>'+esc("Your role prioritizes "+businessRoleConfig().focus+". Review the "+matches.length+" matching record(s) below before drawing conclusions.")+'</p>'+(rb?'<p><strong>Validation priority:</strong> '+esc(rb[2])+'</p>':'')+'<p class="hub-meta">A role-context framing, not an AI-generated conclusion.</p></div>':"";
 box.innerHTML='<div class="hub-result-head"><h2>Evidence matches · '+matches.length+'</h2><button class="hub-button" id="hubExport">Download evidence CSV</button></div>'+lead+'<div class="hub-stack" style="margin-top:14px">'+matches.map(n=>renderRecord(n)).join("")+'</div>';
 $("hubExport").onclick=()=>hubDownload("medtech-evidence.csv",csv([["Domain","Role","Evidence type","Date","Company","Title","Text","Source","URL"],...matches.map(n=>[currentDomain,currentBusinessRole,n.layer,n.date,n.company,n.title,n.detail,n.source,n.url])]),"text/csv;charset=utf-8");
}
function renderDecisions(){
 const rb=roleBrief(),r=refresh(),d=DOMAIN_DATA[currentDomain],key=currentKey();
 $("pageContent").innerHTML=pageTitle("Decisions & Opportunities","Translate domain signals into role-specific research priorities and decision questions.")+note("Analyst interpretations and proposed research priorities are not observed customer findings.")+
 (rb?'<div class="hub-card"><div class="hub-eyebrow">Role-specific decision lens</div><h2>'+esc(rb[0])+'</h2><p>'+esc(rb[1])+'</p><p><strong>Evidence to validate:</strong> '+esc(rb[2])+'</p></div>':"")+
 section("Opportunity themes",'<div class="hub-grid">'+(d.opportunities||[]).map(n=>'<article class="hub-card"><h3>'+esc(typeof n==="string"?n:n.title||"Opportunity")+'</h3><p>Review supporting market and customer evidence before prioritizing investment.</p>'+goButton("industry",null,"View market evidence")+'</article>').join("")+'</div>')+
 section("Research agenda",'<div class="hub-card"><p>'+esc(r.research||"Identify evidence gaps in the relevant CI and PMR modules.")+'</p><div class="hub-actions">'+goButton("pmr","voc","Customer research")+goButton("pmr","expert-interviews","Expert analysis")+goButton("pmr","quant-surveys","Survey analytics")+'</div></div>')+
 section("Local decision note",currentRole==="Viewer"?note("Viewer access: read-only in this prototype."): '<form id="hubDecisionForm" class="hub-card"><label class="hub-field">Non-confidential note<textarea id="hubDecisionNote" placeholder="Decision, evidence gap, or follow-up to validate">'+esc(decisionNotes[key]||"")+'</textarea></label><button type="submit" class="hub-button primary" style="margin-top:12px">Save for this session</button></form>');
 if($("hubDecisionForm"))$("hubDecisionForm").onsubmit=e=>{e.preventDefault();decisionNotes[key]=$("hubDecisionNote").value;showToast("Local session note saved.");};
}
function renderControl(){
 const signals=(refresh().signals||[]).map((n,i)=>({title:n.title,detail:n.summary,date:n.date,company:n.company,theme:n.theme,url:n.url,source:n.source||n.sourceType,layer:"Public sources",id:i}));
 const key=currentKey();const marked=saved[key]||(saved[key]=new Set());
 const visible=signals.filter(n=>!controlTerm||(n.title+" "+n.detail+" "+n.company+" "+n.theme).toLowerCase().includes(controlTerm.toLowerCase()));
 $("pageContent").innerHTML=pageTitle("Control Center","Review source-dated public intelligence and mark relevant items for local follow-up.")+note("Imported public snapshot through "+(window.MEDTECH_RESEARCH_AS_OF||"unknown date")+". Not a live monitoring or notification service.")+
 '<div class="hub-grid"><article class="hub-card"><h3>'+signals.length+' public signals</h3><p>Selected domain refresh records.</p></article><article class="hub-card"><h3>'+marked.size+' saved for follow-up</h3><p>Current browser session only.</p></article><article class="hub-card"><h3>'+projectRows().filter(p=>p.status!=="Completed").length+' active demo projects</h3><p>Synthetic research portfolio.</p>'+goButton("projects",null,"Open project tracker")+'</article></div>'+
 '<section class="section"><label class="hub-field">Search alerts and signals<input id="hubControlSearch" value="'+esc(controlTerm)+'" placeholder="Company, theme, title..."></label><div class="hub-actions" style="margin-top:12px"><button id="hubControlApply" class="hub-button">Apply filter</button>'+goButton("ci","news-alerts","Full news & alerts")+'</div></section><div class="hub-stack">'+(visible.length?visible.map(n=>renderRecord(n,currentRole==="Viewer"?"":'<button type="button" class="hub-button" data-follow="'+n.id+'">'+(marked.has(n.id)?"Remove follow-up":"Mark for follow-up")+'</button>')).join(""):empty("No matching signals."))+'</div>';
 $("hubControlApply").onclick=()=>{controlTerm=$("hubControlSearch").value.trim();renderControl()};$("hubControlSearch").onkeydown=e=>{if(e.key==="Enter")$("hubControlApply").click()};
 $("pageContent").querySelectorAll("[data-follow]").forEach(b=>b.onclick=()=>{if(currentRole==="Viewer")return;const id=Number(b.dataset.follow);marked.has(id)?marked.delete(id):marked.add(id);renderControl()});
}
function renderProjects(){
 const all=projectRows(),filtered=all.filter(p=>(trackerFilter==="All statuses"||p.status===trackerFilter)&&(!trackerTerm||(p.name+" "+p.purpose+" "+p.owner+" "+p.type).toLowerCase().includes(trackerTerm.toLowerCase())));
 $("pageContent").innerHTML=pageTitle("Project Tracker","Track the imported domain research portfolio by status, method, timeline and next milestone.")+note("All project names, samples, owners, status, timelines and outputs in this view are synthetic demonstration records.",true)+
 '<div class="hub-grid">'+[["Projects",all.length],["Completed",all.filter(p=>p.status==="Completed").length],["Active",all.filter(p=>p.status!=="Completed").length]].map(([label,n])=>'<article class="hub-card"><div class="hub-eyebrow">'+label+'</div><h2 style="font-size:32px">'+n+'</h2></article>').join("")+'</div>'+
 '<section class="section hub-card"><div class="hub-form"><label class="hub-field">Status<select id="hubTrackerStatus">'+["All statuses",...new Set(all.map(p=>p.status))].map(s=>'<option'+(s===trackerFilter?' selected':'')+'>'+esc(s)+'</option>').join("")+'</select></label><label class="hub-field">Search projects<input id="hubTrackerTerm" value="'+esc(trackerTerm)+'" placeholder="Project, method or owner"></label><button class="hub-button" id="hubTrackerApply">Apply filters</button><button class="hub-button" id="hubTrackerExport">Export CSV</button></div><div class="hub-divider"></div>'+pmrProjectTrackerTable(filtered)+'</section>'+section("Explore research",'<div class="hub-actions">'+goButton("pmr",null,"PMR portfolio")+goButton("pmr","expert-interviews","Voice of Experts")+goButton("pmr","quant-surveys","Survey Analytics")+'</div>');
 $("hubTrackerApply").onclick=()=>{trackerFilter=$("hubTrackerStatus").value;trackerTerm=$("hubTrackerTerm").value;renderProjects()};
 $("hubTrackerExport").onclick=()=>hubDownload("medtech-demo-projects.csv",csv([["Evidence status","Domain","Project","Status","Method","Sample","Start","End","Owner","Next milestone"],...filtered.map(p=>["Synthetic demo",currentDomain,p.name,p.status,p.type,p.sample,p.start,p.end,p.owner,p.nextMilestone])]),"text/csv;charset=utf-8");
}
function renderReports(){
 const rows=repoDomainDocs().filter(d=>!reportTerm||(d.title+" "+d.description+" "+d.type).toLowerCase().includes(reportTerm.toLowerCase()));
 $("pageContent").innerHTML=pageTitle("Reports & Deliverables","Find linked evidence dashboards, synthetic project outputs and original public sources.")+note("Project report entries are demo metadata; no actual client report or transcript is supplied by this integration.",true)+'<div class="hub-card hub-form"><label class="hub-field">Search documents<input id="hubReportTerm" value="'+esc(reportTerm)+'" placeholder="Reports, sources or topic"></label><button class="hub-button" id="hubReportApply">Search</button>'+goButton("repository",null,"Knowledge repository")+'</div><div class="hub-grid section" id="hubReportRows"></div>';
 const box=$("hubReportRows");rows.forEach(d=>{const card=document.createElement("article");card.className="hub-card";card.innerHTML='<div class="hub-meta">'+esc([d.type,d.date].filter(Boolean).join(" · "))+'</div><h3>'+esc(d.title)+'</h3><p>'+esc(d.description||"")+'</p><div class="hub-actions">'+(d.id.startsWith("pmr-")?badge("Illustrative PMR"):badge("Research reference"))+srcLink(d.url,"Open source")+'</div>';if(d.route){const b=document.createElement("button");b.className="hub-button";b.textContent="Open dashboard";b.onclick=()=>navigate(d.route.type,d.route.id);card.append(b)}box.append(card)});
 if(!rows.length)box.innerHTML=empty("No matching records.");$("hubReportApply").onclick=()=>{reportTerm=$("hubReportTerm").value.trim();renderReports()};
}
function renderMethodology(){
 $("pageContent").innerHTML=pageTitle("Methodology & Audit","Review research provenance, evidence labels and prototype access limitations.")+
 '<div class="hub-grid"><article class="hub-card"><h3>Research source</h3><p>Imported unchanged from the MedTech-360 data library at commit 68c0870f28d35daaf12ceff0b545763d8779115e.</p>'+srcLink("https://github.com/AtanuBarik/MedTech-360/tree/68c0870f28d35daaf12ceff0b545763d8779115e","Research repository")+'</article><article class="hub-card"><h3>Workspace experience</h3><p>Quest-inspired decision intelligence, role-aware navigation, evidence retrieval, project tracker and governance layout. No Quest-specific client datasets are imported.</p>'+srcLink("https://github.com/AtanuBarik/quest-intelligence-360/tree/00a187dd1aa3cc8563a4686a44a5ac9b008bdfa1","UX reference repository")+'</article><article class="hub-card"><h3>Public research freshness</h3><p>'+esc(window.MEDTECH_RESEARCH_AS_OF||"Not recorded")+' is the inherited research cutoff; original metrics retain their reporting periods. The import date is not independent source verification.</p></article><article class="hub-card"><h3>Evidence classifications</h3><p><strong>Public sources:</strong> linked external disclosures; <strong>analyst synthesis:</strong> interpretations and hypotheses; <strong>illustrative PMR:</strong> synthetic projects, respondents and quotes, not completed fieldwork.</p></article><article class="hub-card"><h3>Access &amp; governance</h3><p>Selected role and access mode are browser-side demo controls only. Viewer is read-only for local workflow actions. Actual production authorization, file storage, audit logging and approved LLM retrieval require an authenticated backend.</p></article><article class="hub-card"><h3>Security</h3><p>This GitHub Pages site is public. Never place client data, private documents, secrets or real credentials here. Local notes and follow-up flags are session-only and not transmitted to a backend.</p></article></div>'+
 section("Original domain sources",'<div class="hub-card">'+sourcesHtml(DOMAIN_DATA[currentDomain])+'</div>');
}
function renderSearch(){
 const matches=rank(lastSearch,"All evidence").slice(0,24),modules=[...CI_SUBSEGMENTS.map(x=>({...x,type:"ci"})),...PMR_SUBSEGMENTS.map(x=>({...x,type:"pmr"}))].filter(x=>tokens(lastSearch).some(t=>(x.title+" "+x.overview).toLowerCase().includes(t)));
 $("pageContent").innerHTML=pageTitle("Search intelligence","Results for “"+lastSearch+"” in "+currentDomain+".")+note("Results include clearly labeled synthetic PMR and public evidence; not all repository text is indexed.")+
 section("Matching modules",modules.length?'<div class="hub-grid">'+modules.map(x=>'<article class="hub-card"><h3>'+esc(x.title)+'</h3><p>'+esc(x.overview)+'</p>'+goButton(x.type,x.id,"Open module")+'</article>').join("")+'</div>':empty("No matching modules."))+
 section("Evidence matches",matches.length?'<div class="hub-stack">'+matches.map(n=>renderRecord(n)).join("")+'</div>':empty("No matching evidence. Try another keyword."));
}
function hubWelcome(){const p=$("pageContent");if(!p||p.querySelector(".hub-context-card"))return;const rb=roleBrief();const div=document.createElement("div");div.className="hub-context-card";div.innerHTML='<div><div class="hub-eyebrow">MY HUB · '+esc(currentRole)+'</div><h2>Welcome, '+esc(session.name||"MedTech team")+'</h2><p>'+esc(businessRoleConfig().short+" · "+currentDomain)+'</p><p>'+esc(rb?.[0]||businessRoleConfig().focus)+'</p></div><div class="hub-shortcuts">'+goButton("insights",null,"Insights Engine")+goButton("control",null,"Control Center")+goButton("projects",null,"Project Tracker")+'</div>';p.prepend(div)}
function priorityNav(){const box=$("hubPriorityNav");if(!box)return;box.replaceChildren();const title=document.createElement("div");title.className="hub-priority-title";title.textContent="PRIORITY FOR YOUR ROLE";box.append(title);(ROLE_PRIORITY[currentBusinessRole]||[]).forEach(([t,id])=>{const def=(t==="ci"?CI_SUBSEGMENTS:PMR_SUBSEGMENTS).find(x=>x.id===id);if(!def)return;const b=document.createElement("button");b.className="nav-btn hub-nav-priority hub-route";b.dataset.hubRoute=t+"/"+id;b.textContent=def.title;b.onclick=()=>navigate(t,id);box.append(b)})}
function markNav(){const route=currentPage.id?currentPage.type+"/"+currentPage.id:currentPage.type;document.querySelectorAll(".hub-route").forEach(b=>{b.classList.toggle("active",b.dataset.hubRoute===route);if(b.dataset.hubRoute===route)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});document.querySelectorAll(".nav-btn,.nav-parent,.subnav-btn").forEach(b=>{if(b.classList.contains("active"))b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")})}
window.hubToggleMenu=function(){const open=$("appScreen").classList.toggle("hub-menu-open");$("hubMenu").setAttribute("aria-expanded",String(open))};
function closeMenu(){$("appScreen").classList.remove("hub-menu-open");$("hubMenu").setAttribute("aria-expanded","false")}
window.hubChangeContext=function(){$("appScreen").classList.add("hidden");session.stage="role";saveSession();closeMenu();goRoleSelection()};
initializeApp=function(){old.initialize();$("navExecutive").querySelector("span:last-child").textContent="MY HUB";priorityNav();$("topDomainSelect").setAttribute("aria-label","Therapy domain");$("accessActionBtn").title="Browser-side prototype access";markNav()};
goRoleSelection=function(){const n=$("hubName")?.value.trim();if(n)session.name=n.slice(0,70);session.stage="role";saveSession();$("appScreen").classList.add("hidden");old.role();$("email").value="";$("password").value="";window.scrollTo(0,0)};
chooseAccessType=function(role){session={...session,stage:"app",role,businessRole:currentBusinessRole,domain:currentDomain};saveSession();old.choose(role)};
logout=function(){session={};saved={};decisionNotes={};queryResult=[];queryState={question:"",layer:"Public sources",from:"",to:"",mode:"Decision brief"};try{sessionStorage.removeItem(HUB_SESSION)}catch{}$("hubName").value="";repositoryUploads=[];repositoryConnections={};old.logout();closeMenu()};
switchDomain=function(name){if(!DOMAIN_DATA[name])return;queryResult=[];queryState.question="";controlTerm="";trackerTerm="";trackerFilter="All statuses";reportTerm="";lastSearch="";repositoryState={type:"All document types",workstream:"All workstreams",source:"All sources",search:""};if(currentPage.type==="search")currentPage={type:"executive"};session.domain=name;saveSession();old.domain(name)};
handleRepositoryUpload=function(input){if(currentRole==="Viewer"){input.value="";showToast("Viewer access is read-only.");return}old.upload(input)};
toggleRepositoryConnector=function(name){if(currentRole==="Viewer"){showToast("Viewer access is read-only.");return}old.connect(name)};
handleAccessAction=function(){if(currentRole==="Viewer")showToast("Viewer: read-only demo access.");else if(currentRole==="Hub Owner")navigate("methodology");else navigate("repository")};
const custom={insights:renderInsights,decisions:renderDecisions,control:renderControl,projects:renderProjects,reports:renderReports,methodology:renderMethodology,search:renderSearch};
renderCurrentPage=function(){
 if(custom[currentPage.type]){renderResearchRefreshTimestamp();custom[currentPage.type]()}else{old.render();if(currentPage.type==="executive")hubWelcome();}
 if(currentPage.type==="repository"&&currentRole==="Viewer")$("pageContent").querySelectorAll('input[type="file"],.repo-connector-actions button').forEach(el=>{el.disabled=true;el.title="Viewer access is read-only"});
 markNav();
};
function valid(t,id){return ["executive","industry","repository",...Object.keys(custom)].includes(t)&&!id||t==="ci"&&(!id||CI_SUBSEGMENTS.some(x=>x.id===id))||t==="pmr"&&(!id||PMR_SUBSEGMENTS.some(x=>x.id===id))}
function navRender(t,id,focus){if(!valid(t,id)){t="executive";id=undefined}currentPage={type:t,id};setActiveNav(t,id);if(custom[t]){document.querySelectorAll(".submenu,.nav-parent").forEach(x=>x.classList.remove("open"))}renderCurrentPage();closeMenu();const p=$("pageContent");p.classList.remove("hub-view-enter");void p.offsetWidth;p.classList.add("hub-view-enter");if(focus){window.scrollTo({top:0,behavior:"instant"});p.focus({preventScroll:true})}}
navigate=function(t,id){if(!valid(t,id)){showToast("This view is not available.");return}const hash=id?t+"/"+id:t;navRender(t,id,true);if(location.hash!=="#"+hash)location.hash=hash};
runGlobalSearch=function(){lastSearch=$("globalSearch").value.trim();if(!lastSearch){showToast("Enter a search term.");return}navigate("search")};
window.removeEventListener("hashchange",handleHash);
window.addEventListener("hashchange",()=>{if($("appScreen").classList.contains("hidden"))return;const [t,id]=location.hash.slice(1).split("/");if(t===currentPage.type&&id===currentPage.id)return;navRender(t||"executive",id,true)});
if(session.stage==="app"&&BUSINESS_ROLES[session.businessRole]&&DOMAIN_DATA[session.domain]&&["Hub Owner","Contributor","Viewer"].includes(session.role)){
 currentBusinessRole=session.businessRole;currentDomain=session.domain;currentRole=session.role;$("loginScreen").classList.add("hidden");hideOnboarding();$("appScreen").classList.remove("hidden");initializeApp();const [t,id]=location.hash.slice(1).split("/");navRender(valid(t,id)?t:"executive",valid(t,id)?id:undefined,false)
}
})();
