/* Workspace layout, scope, accessibility and presentation layer. Research files are untouched. */
(function(){
"use strict";
const app=$("appScreen"),sidebar=$("hubSidebar"),separator=$("hubResize"),collapse=$("hubCollapse"),widen=$("hubWiden"),overall=$("hubOverall"),onboard=$("onboardOverall"),contentWidth=$("hubContentWidth");
const prefKey="medtech360Hub-layout-v2";
function readPrefs(){try{return JSON.parse(localStorage.getItem(prefKey)||"{}")}catch{return {}}}
let prefs={width:274,collapsed:false,content:"full",...readPrefs()},scope=false,widePrevious=null;
try{scope=sessionStorage.getItem("medtech360Hub-overall")==="true"}catch{}
function save(){try{localStorage.setItem(prefKey,JSON.stringify(prefs))}catch{}}
const icons={
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 collapse:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m7-11-3 3 3 3"/>',
 expand:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m4-11 3 3-3 3"/>',
 widen:'<path d="M4 5v14M20 5v14M8 12h8m-3-3 3 3-3 3"/>',
 restore:'<path d="M4 5v14M20 5v14M16 12H8m3-3-3 3 3 3"/>',
 home:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 spark:'<path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 market:'<path d="M3 3v18h18M6 16l5-5 4 3 5-8m-4 0h4v4"/>',
 bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',
 competitive:'<path d="M3 19h18M5 19v-7h4v7m3 0V5h4v14m3 0v-4h2v4"/>',
 research:'<circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 5.5 5.5M7 10h6m-3-3v6"/>',
 tracker:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M9 3h6v4H9zM8 12l2 2 3-4m-5 8h8"/>',
 report:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
 library:'<rect x="3" y="4" width="4" height="16" rx="1"/><rect x="9" y="4" width="4" height="16" rx="1"/><path d="m15 5 4-1 3 15-4 1z"/>',
 shield:'<path d="M12 2 3.5 6v6c0 5 5 8.5 8.5 10 3.5-1.5 8.5-5 8.5-10V6L12 2Z"/><path d="m8 12 3 3 5-6"/>',
 people:'<circle cx="9" cy="7" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3m1-17a3 3 0 0 1 0 6m1 4a6 6 0 0 1 4 6"/>',
 product:'<path d="m12 2 9 5-9 5-9-5 9-5Zm-9 5v10l9 5 9-5V7M12 12v10"/>',
 commercial:'<path d="M3 11v3l4 1 12 5V5L7 10l-4 1Zm4-1v5l3 5h3l-2-4M22 9v7"/>',
 strategy:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/>',
 medical:'<path d="M8 3h8v6h6v6h-6v6H8v-6H2V9h6z"/>',
 immune:'<path d="M5 3v5l7 5 7-5V3M12 13v8M4 5h2m12 0h2"/><circle cx="12" cy="13" r="2"/>',
 diabetes:'<path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z"/><path d="M8 15h3l2-3 2 3h2"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 bone:'<path d="M8 4a3 3 0 0 0-5 3 3 3 0 0 0 4 3l7 7a3 3 0 0 0 3 4 3 3 0 0 0 3-5 3 3 0 0 0-4-2l-7-7a3 3 0 0 0-1-3Z"/>',
 wound:'<rect x="3" y="7" width="18" height="10" rx="5" transform="rotate(-35 12 12)"/><rect x="9" y="9" width="6" height="6" rx="1" transform="rotate(-35 12 12)"/><path d="M5 12h.1m13 0h.1"/>',
 lab:'<path d="M9 3h6M10 3v7l-6 9a1.2 1.2 0 0 0 1 2h14a1.2 1.2 0 0 0 1-2l-6-9V3M7 15h10"/><path d="M10 18h.1m4-5h.1"/>'
};
function svg(name){return '<svg class="hub-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[name]||icons.home)+'</svg>'}
window.hubDomainIcon=n=>svg(/immuno/i.test(n)?"immune":/diabetes/i.test(n)?"diabetes":/eye/i.test(n)?"eye":/ortho/i.test(n)?"bone":/wound/i.test(n)?"wound":"lab");
function decorate(){
 const roleIcons=["people","product","commercial","strategy","medical"];
 document.querySelectorAll(".business-role-card .role-icon").forEach((el,i)=>{el.innerHTML=svg(roleIcons[i])});
 document.querySelectorAll(".access-role-grid .role-icon").forEach((el,i)=>{el.innerHTML=svg(["shield","report","eye"][i])});
 const map={navExecutive:"home",navIndustry:"market",navCi:"competitive",navPmr:"research",navRepository:"library",insights:"spark",decisions:"target",control:"bell",projects:"tracker",reports:"report",methodology:"shield"};
 sidebar.querySelectorAll(".nav-btn,.nav-parent").forEach(b=>{const key=b.id||b.dataset.hubRoute,ico=b.querySelector(".nav-ico");if(ico){ico.innerHTML=svg(map[key]);b.title=b.querySelector("span:nth-child(2)")?.textContent.trim()||b.textContent.trim();b.setAttribute("aria-label",b.title)}});
 document.querySelectorAll(".ev-logo").forEach(b=>{if(!b.querySelector(".hub-brand-mark")){const mark=document.createElement("span");mark.className="hub-brand-mark";mark.innerHTML='<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="9" fill="#034c1f"/><path d="M8 23V12l10 7 10-7v11M8 25l10 5 10-5" fill="none" stroke="white" stroke-width="2.5" stroke-linejoin="round"/><circle cx="18" cy="7" r="3" fill="#c6d52f"/></svg>';b.prepend(mark)}});
}
const roleMap={
 "Executive Leadership Team":{ci:["company-profiles","news-alerts","product-portfolio","ma-partnerships","social-digital","strategy-positioning","conference-kol"],pmr:["voc","expert-interviews","quant-surveys"]},
 "Product & Portfolio Management Team":{ci:["company-profiles","news-alerts","product-portfolio","strategy-positioning"],pmr:["voc","expert-interviews","quant-surveys"]},
 "Marketing, Branding & Commercial Excellence Team":{ci:["company-profiles","news-alerts","product-portfolio","social-digital","strategy-positioning"],pmr:["voc","quant-surveys"]},
 "Strategy & Business Development Team":{ci:["company-profiles","news-alerts","product-portfolio","ma-partnerships","strategy-positioning"],pmr:["voc","expert-interviews","quant-surveys"]},
 "Medical & Clinical Affairs, R&D & Innovation Team":{ci:["company-profiles","news-alerts","product-portfolio","conference-kol"],pmr:["voc","expert-interviews","quant-surveys"]}
};
Object.keys(BUSINESS_ROLES).forEach((role,i)=>{if(roleMap[role])roleMap[role].pmr.push(...(window.HUB_PMR_STUDIES?.definitions||[]).filter(d=>d.roles.includes(i)).map(d=>d.id))});
window.hubIsOverall=()=>scope;
window.hubScopeAllows=(type,id)=>scope||!id||!["ci","pmr"].includes(type)||(roleMap[currentBusinessRole]?.[type]||[]).includes(id);
function scopeNav(){
 overall.checked=scope;onboard.checked=scope;
 sidebar.querySelectorAll(".subnav-btn[data-route]").forEach(b=>{const [t,id]=b.dataset.route.split("/");b.hidden=!hubScopeAllows(t,id);b.classList.remove("role-priority");b.querySelectorAll("span").forEach(s=>{if(s.textContent.trim()==="Priority")s.remove()})});
 const name=$("sideBusinessRole");if(name){name.textContent=scope?"All business functions":businessRoleConfig().short} const user=$("sideUserName");if(user)user.textContent=window.hubDisplayName?.()||"MedTech team";
 const box=$("hubPriorityNav");if(box)box.replaceChildren();
 decorate();
}
function setScope(value,repaint=true){scope=!!value;try{sessionStorage.setItem("medtech360Hub-overall",String(scope))}catch{}scopeNav();if(repaint&&!app.classList.contains("hidden")){if(!hubScopeAllows(currentPage.type,currentPage.id))navigate("executive");else renderCurrentPage()}}
window.hubSetScope=value=>setScope(value,false);overall.onchange=()=>{overall.checked=scope};onboard.onchange=()=>setScope(onboard.checked,false);
const previousInit=initializeApp;initializeApp=function(){previousInit();scopeNav();applyLayout()};
const previousRole=goRoleSelection;goRoleSelection=function(){previousRole();onboard.checked=scope};
const previousNavigate=navigate;navigate=function(type,id){if(!hubScopeAllows(type,id)){showToast("Choose Overall content view in your team settings to open this workstream.");return}if(prefs.collapsed&&["ci","pmr"].includes(type)&&!id&&innerWidth>900){prefs.collapsed=false;applyLayout();save()}previousNavigate(type,id);scopeNav();cleanView()};
const prevRender=renderCurrentPage;renderCurrentPage=function(){prevRender();scopeNav();cleanView()};
const previousLogout=logout;logout=function(){scope=false;try{sessionStorage.removeItem("medtech360Hub-overall")}catch{}previousLogout();overall.checked=false;onboard.checked=false};
function bounds(){return {min:200,max:Math.max(200,Math.min(460,innerWidth-480,Math.round(innerWidth*.44)))}}
function applyLayout(){
 const b=bounds();prefs.width=Math.max(b.min,Math.min(b.max,Number(prefs.width)||274));app.style.setProperty("--hub-nav-width",prefs.width+"px");app.classList.toggle("hub-collapsed",prefs.collapsed);app.classList.toggle("hub-comfortable",prefs.content==="comfortable");separator.setAttribute("aria-valuemin",String(b.min));separator.setAttribute("aria-valuemax",String(b.max));separator.setAttribute("aria-valuenow",String(prefs.width));separator.setAttribute("aria-disabled",String(prefs.collapsed));separator.tabIndex=prefs.collapsed?-1:0;collapse.innerHTML=svg(prefs.collapsed?"expand":"collapse");collapse.setAttribute("aria-label",prefs.collapsed?"Expand navigation":"Collapse navigation");collapse.setAttribute("aria-expanded",String(!prefs.collapsed));widen.innerHTML=svg(widePrevious===null?"widen":"restore");widen.setAttribute("aria-label",widePrevious===null?"Widen navigation":"Restore navigation width");const mode=["16:9","4:3","3:4","9:16"].includes(prefs.content)?prefs.content:"full";contentWidth.value=mode;app.dataset.contentLayout=mode;
}
collapse.onclick=()=>{prefs.collapsed=!prefs.collapsed;applyLayout();save()};
widen.onclick=()=>{prefs.collapsed=false;if(widePrevious===null){widePrevious=prefs.width;prefs.width=bounds().max}else{prefs.width=widePrevious;widePrevious=null}applyLayout();save()};
contentWidth.onchange=()=>{prefs.content=contentWidth.value;applyLayout();save()};
function setWidth(value){prefs.width=value;widePrevious=null;applyLayout();save()}
let drag=null;
separator.addEventListener("pointerdown",e=>{if(prefs.collapsed||innerWidth<=900||e.button!==0)return;e.preventDefault();drag=e.pointerId;separator.setPointerCapture(e.pointerId);app.classList.add("hub-dragging")});
separator.addEventListener("pointermove",e=>{if(drag!==e.pointerId)return;setWidth(e.clientX-app.getBoundingClientRect().left)});
function stopDrag(){drag=null;app.classList.remove("hub-dragging")}
separator.addEventListener("pointerup",stopDrag);separator.addEventListener("pointercancel",stopDrag);separator.addEventListener("lostpointercapture",stopDrag);
separator.addEventListener("dblclick",()=>setWidth(274));
separator.addEventListener("keydown",e=>{if(prefs.collapsed)return;let v=prefs.width;if(e.key==="ArrowLeft")v-=16;else if(e.key==="ArrowRight")v+=16;else if(e.key==="Home")v=bounds().min;else if(e.key==="End")v=bounds().max;else return;e.preventDefault();setWidth(v)});
window.addEventListener("resize",()=>{if(innerWidth>900)applyLayout()});
const previousOpen=openSegment;openSegment=function(type){if(prefs.collapsed&&innerWidth>900){prefs.collapsed=false;applyLayout();save()}previousOpen(type);scopeNav()};
function workspaceCard(icon,title,description,route,id){return '<article class="hub-card hub-module-card"><span class="hub-module-icon">'+svg(icon)+'</span><h3>'+esc(title)+'</h3><p>'+esc(description)+'</p><button class="hub-button" data-open-type="'+route+'" '+(id?'data-open-id="'+id+'"':'')+'>Explore <span aria-hidden="true">→</span></button></article>'}
renderExecutiveHub=function(){
 const p=$("pageContent"),role=businessRoleConfig(),d=DOMAIN_DATA[currentDomain],pmr=window.PMR_DEMO_DATA?.[currentDomain],news=execNews(),macro=execDaily().macro||[];
 $("breadcrumbSmall").textContent="MedTech 360 Hub / MY HUB";$("breadcrumbTitle").textContent=currentDomain+" — "+(scope?"Overall content":role.short);
 const cards=[["spark","Insights Engine","Find relevant source-linked evidence and formulate decision questions.","insights"],["market","Industry Overview","Market structure, segments, growth, ecosystems and regional outlook.","industry"],["competitive","Competitive Intelligence","Company intelligence, monitoring and benchmarking across relevant workstreams.","ci"],["research","Primary Market Research","Customer experience, commercial research, adoption, innovation and cross-study analysis.","pmr"],["target","Decisions & Opportunities","Function-specific strategic interpretation and research agenda.","decisions"],["tracker","Project Tracker","Study milestones and portfolio status.","projects"]];
 p.innerHTML='<section class="hub-grid hub-home-metrics">'+[["Public signals",news.length,"bell"],["Tracked companies",(d.players||[]).length,"competitive"],["Research records",(pmr?.projects||[]).length,"research"],["Market context",currentDomain,"market"]].map(([label,val,icon])=>'<article class="hub-card hub-metric-card"><span class="hub-module-icon">'+svg(icon)+'</span><div class="hub-meta">'+label+'</div><strong>'+esc(val)+'</strong>'+(label==="Research records"?'<small class="hub-meta">Illustrative portfolio</small>':"")+'</article>').join("")+'</section><section class="section"><div class="hub-result-head"><h2>Explore your workspace</h2><span class="hub-meta">'+esc(scope?"All business functions":role.short)+'</span></div><div class="hub-grid hub-module-grid">'+cards.map(x=>workspaceCard(...x)).join("")+'</div></section>'+
 (macro.length?'<section class="section"><div class="hub-result-head"><h2>Macroeconomic & external-factor watch</h2></div><div class="card"><p class="hub-meta">Directional factors for decision monitoring, not measured outcomes.</p>'+execMacroTable()+'</div></section>':"");
 p.querySelectorAll("[data-open-type]").forEach(b=>b.onclick=()=>navigate(b.dataset.openType,b.dataset.openId));
};
const oldIndustry=renderIndustryOverview;renderIndustryOverview=function(){oldIndustry();const p=$("pageContent");for(const title of ["Strategic interpretation","Current source-linked developments","Recent competitive signals"]){const h=Array.from(p.querySelectorAll("h3")).find(x=>x.textContent.trim()===title);const card=h?.closest(".card");if(card){const parent=card.parentElement;card.remove();if(parent.children.length===0)parent.closest("section")?.remove();else if(parent.children.length===1)parent.classList.add("hub-single-column")}}};
const previousDocs=repoDomainDocs;repoDomainDocs=function(){
 const original=previousDocs().filter(d=>!d.id.startsWith("pmr-")&&!d.id.startsWith("web-")&&d.id!=="ci-news");
 const sources=window.DOMAIN_EVIDENCE?.[currentDomain]?.sources||[];const seen=new Set(original.map(x=>x.url).filter(Boolean));
 sources.forEach((s,i)=>{if(s.url&&!seen.has(s.url)){seen.add(s.url);original.push({id:"domain-source-"+i,title:s.title,type:"External source",workstream:"Industry Overview",source:"Public research",date:s.date||"Reference period varies",owner:"External source",format:"Web",status:"Linked",description:s.fact||"Supporting domain research.",url:s.url})}});return original;
};
const oldRepository=renderKnowledgeRepository;renderKnowledgeRepository=function(){oldRepository();const p=$("pageContent");const heading=p.querySelector(".repository-hero h1");if(heading)heading.textContent="Research source & document library";const intro=p.querySelector(".repository-hero p");if(intro)intro.textContent="Access source references, analytical dashboards and locally staged files. Completed research output metadata is available in Reports & Deliverables.";if(currentRole==="Viewer")p.querySelectorAll('input[type="file"],.repo-connector-actions button').forEach(b=>b.disabled=true)};
function cleanView(){
 const p=$("pageContent");if(!p)return;
 p.querySelectorAll(".hub-context-card").forEach(el=>{if(scope){const copy=el.querySelector("div>p");if(copy)copy.textContent="All business functions · "+currentDomain;const details=el.querySelectorAll("p");if(details[1])details[1].textContent="Explore every functional workstream and compare decision lenses in Decisions & Opportunities."}});
 p.querySelectorAll(".card,.hub-card,.fact-card,.exec-fact-card,.cap-card,.role-card,.domain-card").forEach(el=>el.classList.add("hub-fluid-item"));
 p.querySelectorAll("svg").forEach(s=>{if(!s.classList.contains("hub-icon-svg")&&s.getAttribute("viewBox")){s.classList.add("hub-fluid-svg");s.querySelectorAll("text[font-size]").forEach(t=>{const size=Number(t.getAttribute("font-size"));if(size&&size<13)t.setAttribute("font-size","13")})}});
}
function wording(s){return s.replace(/\bpublic-source\b/gi,"source-linked").replace(/\bpublic sources\b/gi,"Published sources").replace(/\bpublic research\b/gi,"Published research").replace(/\bpublic disclosures\b/gi,"Published disclosures").replace(/\bpublic signals\b/gi,"Published signals").replace(/\bpublic intelligence\b/gi,"Intelligence").replace(/\bpublic workspace\b/gi,"workspace").replace(/\billustrative\b/gi,"synthetic").replace(/\bsimulated\b/gi,"browser-only").replace(/\bprototype credentials\b/gi,"sample credentials").replace(/\bprototype access\b/gi,"simulated access").replace(/\bprototype behavior\b/gi,"workspace behavior").replace(/\bprototype chatbot\b/gi,"local assistant").replace(/\bprototype mode\b/gi,"simulated mode").replace(/\bprototype workspace\b/gi,"workspace").replace(/\bprototype functionality\b/gi,"simulated functionality").replace(/\bprototype\b/gi,"workspace").replace(/\bdemo data\b/gi,"illustrative data").replace(/\bdemo results\b/gi,"illustrative results").replace(/\bdemo values\b/gi,"illustrative values").replace(/\bdemo placeholders\b/gi,"illustrative placeholders").replace(/\bdemo-only\b/gi,"illustrative only").replace(/\bdemo\b/gi,"illustrative").replace(/\billustrative illustrative\b/gi,"illustrative").replace(/\bsynthetic illustrative\b/gi,"synthetic");}
function cleanNode(root){
 if(root.nodeType===3){const par=root.parentElement;if(!par||par.closest("script,style,textarea,code,pre,[contenteditable=true],[data-user-text]"))return;const next=wording(root.nodeValue);if(next!==root.nodeValue){if(par.tagName==="OPTION"&&!par.hasAttribute("value"))par.setAttribute("value",par.value);root.nodeValue=next}return}
 if(root.nodeType!==1||root.matches("script,style,textarea,code,pre,[contenteditable=true]"))return;
 const elements=[root,...root.querySelectorAll("[title],[aria-label],[placeholder],[alt]")];for(const el of elements){for(const a of ["title","aria-label","placeholder","alt"]){if(!el.hasAttribute(a))continue;const old=el.getAttribute(a),next=wording(old);if(old!==next)el.setAttribute(a,next)}}
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode())cleanNode(n);
}
const observer=new MutationObserver(records=>{for(const rec of records){if(rec.type==="characterData")cleanNode(rec.target);else if(rec.type==="attributes")cleanNode(rec.target);else for(const n of rec.addedNodes)cleanNode(n)}});
cleanNode(document.body);observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["title","aria-label","placeholder","alt"]});
decorate();renderDomainSelectors();scopeNav();applyLayout();if(!app.classList.contains("hidden"))renderCurrentPage();
})();