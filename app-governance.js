/* Component editing, scoped publishing, requests and audit. Browser-local demonstration of the governance workflow. */
(function(){
"use strict";
const M=window.HUB_GOV_MODEL,STORE="medtech360Hub-governance-v1",p=$("pageContent"),app=$("appScreen"),toolbar=$("hubGovernance"),accessControl=$("contextAccess")?.closest("button");
let catalog=[],metadata=new WeakMap(),originals=new WeakMap(),selectionPage="",storageError="",state=read();
const escText=x=>esc(String(x??"")),actor=()=>M.actor(window.hubDisplayName?.(),currentRole),route=()=>currentPage.type+(currentPage.id?"/"+currentPage.id:""),time=()=>new Date().toISOString(),owner=()=>currentRole==="Hub Owner",contributor=()=>currentRole==="Contributor";
const allSelectors="section,.section,.hero,.hub-page-title,.page-head,.hub-context-card,.hub-card,.card,.research-fact,.fact-card,.hub-metric-card,.ci-news-card,.ci-conference-card,.repo-doc-card,.repository-doc-card,.qual-case,.cp-product-card,.cp-strategy-card,.ci-summary-grid article,.exec-kpis article,.repository-connectors article,.lead-signal,.lead-event,.engine-source,.engine-result-kpis>div,.hub-research-module,.hub-chart-package,[data-drill-ready],table";
const controls="button,input,select,textarea,form,label,svg,canvas,a,.gov-control,.gov-note,.tile-detail-btn,.chart-tools,.table-tools,.column-handle,.row-handle,.hub-v6-icon,.research-tag,.hub-badge,.synthetic-evidence-notice,.research-scope,.ci-chart-note,[data-user-text],.access-disclosure";
function read(){try{return M.load(localStorage.getItem(STORE))}catch(e){storageError="Browser storage is unavailable. Changes cannot be saved.";return M.empty()}}
function save(fn){const next=read();let result;try{result=fn(next);localStorage.setItem(STORE,JSON.stringify(next));state=next;storageError="";return {ok:true,result}}catch(e){return {ok:false,error:String(e.message||e)}}}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
function normalized(s){return String(s||"").replace(/\s+/g," ").trim()}
function variant(){try{return currentPage.id==="company-profiles"?String(companyProfileState.company||""):""}catch{return ""}}
function pageTarget(r=route()){return {key:M.pageKey(currentDomain,r),domain:currentDomain,route:r,kind:"Page",title:normalized($("breadcrumbSmall")?.textContent||r),path:r,variant:""}}
function kind(el){if(el.matches(".hub-chart-package,[data-drill-ready]"))return "Chart / visual";if(el.matches("table"))return "Table";if(el.matches(".hub-research-module"))return "Research summary";if(el.matches("section,.section")&&!el.matches(".hub-card,.card"))return "Section";return "Tile"}
function label(el,k){if(k==="Chart / visual"||k==="Table"){let prev=el.previousElementSibling;while(prev){if(prev.matches("h1,h2,h3,h4"))return normalized(prev.textContent);const h=prev.querySelector("h2,h3,h4");if(h&&!prev.matches(".gov-control,.table-tools"))return normalized(h.textContent);prev=prev.previousElementSibling}if(k==="Table")return normalized(el.querySelector("caption")?.textContent||[...el.querySelectorAll("thead th")].map(x=>x.textContent).join(" / ")).slice(0,160)||"Table";return normalized(el.getAttribute("aria-label")||el.querySelector("[aria-label]")?.getAttribute("aria-label")||"Chart")}
 if(el.matches(".lead-signal"))return normalized(el.querySelector(".lead-signal-title")?.textContent)||"Intelligence signal";
 if(el.matches(".lead-event,.engine-source"))return normalized(el.querySelector("strong")?.textContent)||"Component";
 const h=el.querySelector(":scope > h1,:scope > h2,:scope > h3,:scope > h4,:scope > .section-head h2,:scope > .hub-result-head h2,:scope > .lead-card-head h3,:scope > .title-wrap h1,:scope > .card-title h3,:scope > .card-title h2,:scope > .research-open strong,:scope > div > h1,:scope > div > h2,:scope > div > h3");
 return normalized(h?.textContent||el.getAttribute("aria-label")||el.querySelector(":scope > strong,:scope > div > strong,:scope > div > small,:scope > .hub-meta")?.textContent||el.querySelector("h1,h2,h3,h4")?.textContent||el.className?.baseVal||el.className||el.tagName).slice(0,160)||"Component"
}
function currentScope(){return currentDomain+"|"+route()+"|"+variant()}
function allowed(t,id){return M.routeAllowed(state,currentDomain,t+(id?"/"+id:""),actor())}
window.hubGovernanceRouteAllowed=allowed;
window.hubGovernanceBlocked=()=>p.dataset.govBlocked==="1";
const baseScope=window.hubScopeAllows;
window.hubScopeAllows=(t,id)=>(!baseScope||baseScope(t,id))&&allowed(t,id);
function canReadCurrent(){return allowed(currentPage.type,currentPage.id)&&(!baseScope||baseScope(currentPage.type,currentPage.id))}
function navVisibility(){
 const sidebar=$("hubSidebar"),ids={navExecutive:"executive",navIndustry:"industry",navCi:"ci",navPmr:"pmr",navRepository:"repository"};
 sidebar.querySelectorAll(".nav-btn,.nav-parent,.subnav-btn").forEach(b=>{const r=b.dataset.route||b.dataset.hubRoute||ids[b.id];if(!r)return;const [t,id]=r.split("/");if(id)b.hidden=!window.hubScopeAllows(t,id);else b.hidden=!allowed(t,id)});
 p.querySelectorAll("[data-v6-route],[data-open-type]").forEach(b=>{const [t,id]=b.dataset.v6Route?b.dataset.v6Route.split("/"):[b.dataset.openType,b.dataset.openId];if(t)b.hidden=!window.hubScopeAllows(t,id)});
 if(accessControl){accessControl.disabled=!owner();accessControl.title=owner()?"Change local access mode":"Access type is fixed for this session."}
}
function toolbarState(){const a=actor(),pending=state.requests.filter(q=>q.status==="Pending").length;toolbar.hidden=a.role==="Viewer";toolbar.textContent=a.role==="Hub Owner"?"Manage content"+(pending?" ("+pending+")":""):"Request change";toolbar.title=a.role==="Hub Owner"?"Manage content, publish scoped changes and review requests":"Propose a change or note for owner review";if(!toolbar.hidden)toolbar.onclick=()=>manager();navVisibility()}
function catalogPage(){
 const scope=currentScope();if(selectionPage!==scope){selectionPage=scope;metadata=new WeakMap();originals=new WeakMap()}
 const list=[],counts=new Map(),known=new Set(),page=pageTarget();
 list.push({target:page,el:null,fields:[]});
 for(const el of p.querySelectorAll(allSelectors)){
  if(el.closest(".gov-control,.gov-note,.hub-research-module .research-open")||el.matches(".gov-blocked-placeholder,.gov-note,.gov-control")||el.parentElement.closest(".hub-chart-package,.hub-research-module")||el.matches("[data-drill-ready]")&&el.closest(".hub-chart-package"))continue;
  let parent=el.parentElement.closest(allSelectors);while(parent&&!known.has(parent))parent=parent.parentElement.closest(allSelectors);
  const inherited=parent?metadata.get(parent):null;
  const old=metadata.get(el),k=old?.target.kind||kind(el),title=old?.target.title||label(el,k),base=JSON.stringify([inherited?.target.key||"root",k,title]),ordinal=(counts.get(base)||0)+1;counts.set(base,ordinal);
  const key=old?.target.key||(el.dataset.pmrStable?JSON.stringify(["pmr-special",currentDomain,route(),el.dataset.pmrStable]):JSON.stringify(["component",currentDomain,route(),variant(),hash(base),ordinal]));
  const entry=old||{target:{key,domain:currentDomain,route:route(),variant:variant(),kind:k,title,path:(inherited?inherited.target.path+" / ":"")+title},el,fields:[]};
  metadata.set(el,entry);known.add(el);list.push(entry)
 }
 for(const item of list){if(!item.el)continue;item.fields=collectFields(item.el,known)}
 catalog=list;return list
}
function collectFields(el,known){
 const root=el._hubExpandedContent||el,walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),fields=[],counts=new Map();let n;
 while(n=walker.nextNode()){
  const par=n.parentElement;if(!par||par.closest(controls)||par.closest("[data-gov-protected]"))continue;
  if(root===el){let nearest=par.closest(allSelectors);if(nearest!==el&&known.has(nearest))continue}
  const prev=originals.get(n),text=prev?.text??n.nodeValue,clean=normalized(text);if(!clean||clean.length>12000)continue;
  const b=hash(par.tagName+"|"+clean),num=(counts.get(b)||0)+1;counts.set(b,num);const id=prev?.id||b+"-"+num;
  if(!prev)originals.set(n,{text,id});fields.push({id,text,value:n.nodeValue,node:n,label:par.tagName.toLowerCase()+" · "+clean.slice(0,130)})
 }
 return fields
}
function sizeHost(item){const el=item.el;if(!el)return null;if(el.matches("table"))return el.parentElement.matches(".hub-table-scroll,.table-scroll,.research-table-wrap")?el.parentElement:el;return el}
function syncNote(item,patch){
 const el=item.el;if(!el)return;if(el.matches("[data-drill-ready]:not(.hub-chart-package)")){let note=el.nextElementSibling;if(!note?.classList.contains("gov-visual-note")||note.dataset.govNote!==item.target.key)note=null;if(!patch.note||patch.hidden){note?.remove();return}if(!note){note=document.createElement("aside");note.className="gov-note gov-visual-note";note.dataset.govNote=item.target.key;note.setAttribute("data-user-text","");note.innerHTML="<strong>Approved workspace note</strong><p></p>";el.after(note)}if(note.lastElementChild.textContent!==patch.note)note.lastElementChild.textContent=patch.note;return}const host=el.matches("table")?sizeHost(item):el;
 if(!host||host.namespaceURI!=="http://www.w3.org/1999/xhtml")return;
 const key=item.target.key;let n=Array.from(host.children).find(x=>x.classList.contains("gov-note")&&x.dataset.govNote===key);
 if(!patch.note||patch.hidden){n?.remove();return}
 if(!n){n=document.createElement("aside");n.className="gov-note";n.dataset.govNote=key;n.setAttribute("data-user-text","");const strong=document.createElement("strong");strong.textContent="Approved workspace note";const text=document.createElement("p");n.append(strong,text);if(host.matches("table"))return;host.append(n)}
 if(n.lastElementChild.textContent!==patch.note)n.lastElementChild.textContent=patch.note
}
function applyItem(item){
 if(!item.el)return;const el=item.el,patch=M.resolve(state,item.target.key,actor()),host=sizeHost(item);
 if(el.hasAttribute("data-gov-hidden")!==!!patch.hidden)el.toggleAttribute("data-gov-hidden",!!patch.hidden);
 if(host&&host!==el){host.toggleAttribute("data-gov-aux-hidden",!!patch.hidden);const tools=host.previousElementSibling;if(tools?.classList.contains("table-tools"))tools.toggleAttribute("data-gov-aux-hidden",!!patch.hidden)}
 if(host){if(patch.width!=null){host.style.setProperty("--gov-width",patch.width+"%");host.classList.add("gov-sized-width")}else{host.style.removeProperty("--gov-width");host.classList.remove("gov-sized-width")}
 if(patch.height!=null){host.style.setProperty("--gov-height",patch.height+"px");host.classList.add("gov-sized-height");host.classList.toggle("gov-fixed-height",patch.heightMode==="fixed")}else{host.style.removeProperty("--gov-height");host.classList.remove("gov-sized-height","gov-fixed-height")}}
 for(const f of item.fields){const t=patch.text?.[f.id],value=t&&t.original===f.text?t.value:f.text;if(f.node.nodeValue!==value){if(t)f.node.parentElement?.setAttribute("data-user-text","");f.node.nodeValue=value}f.value=value}
 if(el.matches(".hub-chart-package")&&patch.chartWidth!=null){const stage=el.querySelector(".hub-chart-stage");if(stage&&stage.style.maxWidth!==patch.chartWidth+"%")stage.style.maxWidth=patch.chartWidth+"%";const input=el.querySelector('.chart-tools input[type="range"]');if(input)input.value=patch.chartWidth}
 if(el.matches("table")&&patch.table&&typeof el._hubApplyDimensions==="function"&&el._govTableApplied!==JSON.stringify(patch.table)){el._hubApplyDimensions(patch.table);el._govTableApplied=JSON.stringify(patch.table)}
 if(el.matches(".hub-research-module")&&el._hubExpandedContent){const s=el.querySelector(".research-open strong"),v=el._hubExpandedContent.querySelector("h3")?.textContent;if(s&&v!==undefined&&s.textContent!==v)s.textContent=v}
 syncNote(item,patch);
}
function syncPageNote(item){const patch=M.resolve(state,item.target.key,actor());let note=p.querySelector(":scope > .gov-page-note");if(!patch.note){note?.remove();return}if(!note){note=document.createElement("aside");note.className="gov-note gov-page-note";note.setAttribute("data-user-text","");note.innerHTML="<strong>Approved workspace note</strong><p></p>";p.prepend(note)}if(note.lastElementChild.textContent!==patch.note)note.lastElementChild.textContent=patch.note}
function showBlocked(){
 p.dataset.govBlocked="1";p.innerHTML='<section class="gov-blocked-placeholder"><h2>Content unavailable in this access view</h2><p>This page is outside your current team allocation or has been restricted by a workspace content policy.</p><button class="hub-button" id="govReturnHome">Return to MY HUB</button></section>';
 $("govReturnHome").onclick=()=>{if(allowed("executive"))navigate("executive");else showToast("MY HUB is also restricted in this access view.")};
 catalog=[{target:pageTarget(),el:null,fields:[]}];toolbarState();window.hubRefreshExperience?.()
}
function refresh(){if(app.classList.contains("hidden"))return;state=read();renderCurrentPage()}
function enhance(){
 if(app.classList.contains("hidden"))return;toolbarState();
 if(!canReadCurrent()){if(p.dataset.govBlocked!=="1")showBlocked();return}
 if(p.dataset.govBlocked==="1"){delete p.dataset.govBlocked;renderCurrentPage();return}
 const list=catalogPage();for(const item of list)applyItem(item);syncPageNote(list[0]);
 if(owner())for(const item of list){const el=item.el;if(!el||!el.isConnected||!el.matches("table,.hub-chart-package"))continue;const host=el.matches("table")?sizeHost(item)?.previousElementSibling:el.querySelector(".chart-tools");if(!host||!host.matches(".chart-tools,.table-tools")||host.querySelector(".gov-save-layout"))continue;const b=document.createElement("button");b.type="button";b.className="hub-button gov-control gov-save-layout";b.textContent="Save layout";b.onclick=()=>editor(item,true);host.append(b)}
}
window.hubGovernanceEnhance=enhance;
const oldRender=renderCurrentPage;renderCurrentPage=function(){if(!app.classList.contains("hidden")&&!canReadCurrent()){showBlocked();return}delete p.dataset.govBlocked;const v=oldRender();requestAnimationFrame(enhance);return v};
const originalNavigate=navigate;navigate=function(t,id){if(!allowed(t,id)){currentPage={type:t,id};location.hash=id?t+"/"+id:t;showBlocked();showToast("This page is restricted in the current access view.");return}return originalNavigate(t,id)};
const oldContext=window.hubEditContext;window.hubEditContext=function(t){if(t==="access"&&!owner()){showToast("Only an owner may change the access mode within a session.");return}oldContext(t)};
window.addEventListener("storage",e=>{if(e.key===STORE){document.getElementById("hubDetailDialog")?.close();refresh()}});
const show=(title,html,bind)=>window.hubShowDialog(title,html,bind);
const close=()=>document.getElementById("hubDetailDialog")?.close();
function finish(message){close();refresh();showToast(message)}
const banner='<div class="gov-disclosure"><strong>Browser-local workflow</strong> · Changes and requests persist for named access profiles using this browser. They are not transmitted to other devices. Access selection is not authenticated; do not use confidential data.</div>';
function statusText(s){return s?"Hidden in your current view":"Visible in your current view"}
function descriptions(p){const a=[];if("hidden"in p)a.push(p.hidden?"Hide / remove from view":"Restore visibility");if("width"in p)a.push("Width: "+(p.width==null?"automatic":p.width+"%"));if("height"in p)a.push("Height: "+(p.height==null?"automatic":p.height+" px"));if("heightMode"in p)a.push(p.heightMode==="fixed"?"Fixed, scrollable height":"Minimum, content may expand");if("chartWidth"in p)a.push("Chart width: "+(p.chartWidth==null?"automatic":p.chartWidth+"%"));if("table"in p)a.push(p.table?"Saved table column and row sizes":"Reset table sizes");if(p.text)for(const v of Object.values(p.text))a.push("Text: "+(v.value?'"'+v.value.slice(0,160)+'"':"remove selected text"));if("note"in p)a.push(p.note?"Approved note: "+p.note.slice(0,220):"Remove note");return a}
function manager(){
 if(!owner()&&!contributor())return;state=read();if(p.dataset.govBlocked!=="1")catalogPage();
 const choices=catalog.filter(item=>!item.el||!item.el.closest(".exec-tab-panel:not(.active)")&&(owner()||!item.el.closest("[data-gov-hidden],[data-gov-aux-hidden]")));
 show(owner()?"Content governance":"Propose content changes",()=>banner+'<div class="gov-manager-actions"><button type="button" class="hub-button primary" data-gov-requests>'+(owner()?"Review contributor requests ("+state.requests.filter(q=>q.status==="Pending").length+")":"My requests")+'</button>'+(owner()?'<button type="button" class="hub-button" data-gov-changes>Published changes & audit</button>':'')+'</div><h3>Select a component on this page</h3><p>Choose a page, section, tile, table or chart. Then select the text, layout, visibility or note action.</p><label class="hub-field">Find component<input type="search" data-gov-find placeholder="Search chart, section or heading"></label><div class="gov-catalog">'+choices.map((item,i)=>'<button class="gov-catalog-item" type="button" data-gov-target="'+i+'"><span><small>'+escText(item.target.kind)+'</small><strong>'+escText(item.target.title)+'</strong><small>'+escText(item.target.path)+'</small></span><span>'+escText(statusText(M.resolve(state,item.target.key,actor()).hidden))+' ›</span></button>').join("")+'</div>',root=>{
  root.querySelector("[data-gov-requests]").onclick=requests;const changes=root.querySelector("[data-gov-changes]");if(changes)changes.onclick=published;
  root.querySelectorAll("[data-gov-target]").forEach(b=>b.onclick=()=>editor(choices[Number(b.dataset.govTarget)]));
  root.querySelector("[data-gov-find]").oninput=e=>{const term=e.target.value.toLowerCase();root.querySelectorAll("[data-gov-target]").forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(term))}
 })
}
function editor(item,saveLayout=false){
 if(!item||(!owner()&&!contributor()))return;
 const own=owner(),page=item.target.kind==="Page",el=item.el,fields=item.fields||[],patch=M.resolve(state,item.target.key,actor()),table=!!el?.matches("table")&&typeof el._hubCaptureDimensions==="function",chart=!!el?.matches(".hub-chart-package");
 const currentChart=chart?parseInt(el.querySelector(".hub-chart-stage")?.style.maxWidth||"100",10):100;
 const title=own?"Edit component":"Request component change";
 show(title,()=>banner+'<div class="gov-target"><small>'+escText(item.target.kind+" · "+item.target.route)+'</small><h3>'+escText(item.target.title)+'</h3><p>'+escText(item.target.path)+'</p></div><form data-gov-editor class="gov-form"><label class="hub-field">Visibility<select name="visibility"><option value="">No change</option><option value="hide">Hide / remove from selected view</option><option value="show">Restore visibility</option></select></label>'+
 (!page?'<div class="gov-form-grid"><label class="hub-field">Width (%)<input name="width" type="number" min="0" max="100" placeholder="No change · 0 resets"></label><label class="hub-field">Height (px)<input name="height" type="number" min="0" max="1800" placeholder="No change · 0 resets"></label></div><label class="hub-field">Height behavior<select name="heightMode"><option value="">No change</option><option value="minimum">Minimum · content can expand</option><option value="fixed">Fixed · scroll inside component</option></select></label><p class="hub-meta">Width 25–100%; height 70–1800 px, or 0 for automatic. Use minimum height for readable, expanding content.</p>':'<p class="hub-meta">Page restrictions also apply to child workstreams when the parent CI or PMR page is hidden.</p>')+
 (table&&own?'<label class="gov-inline"><input type="checkbox" name="table" '+(saveLayout?'checked':'')+'> Save the current dragged column and row sizes</label><label class="gov-inline"><input type="checkbox" name="tableReset"> Reset table sizing to automatic</label>':'')+
 (chart?'<label class="hub-field">Chart display width (%)<input name="chartWidth" type="number" min="0" max="100" '+(saveLayout?'value="'+currentChart+'"':'placeholder="No change · 0 resets"')+'></label>':'')+
 (fields.length?'<label class="hub-field">Text to modify<select name="field"><option value="">No text change</option>'+fields.map((f,i)=>'<option value="'+i+'">'+escText(f.label)+'</option>').join("")+'</select></label><label class="hub-field" data-gov-replacement hidden>Replacement text<textarea name="replacement" rows="4" maxlength="12000"></textarea><small>Clear the field to remove the selected text. Original research files and chart data are unchanged.</small></label>':'<p class="hub-meta">No individually editable narrative text is available in this component.</p>')+
 '<label class="hub-field">Note action<select name="noteAction"><option value="">No change</option><option value="add">Add / replace approved note</option><option value="remove">Remove approved note</option></select></label><label class="hub-field" data-gov-note-field hidden>Note<textarea name="note" rows="3" maxlength="4000">'+escText(patch.note||"")+'</textarea></label>'+
 (!own?'<label class="hub-field">Reason for this request<textarea name="reason" required rows="3" maxlength="4000" placeholder="What should change, and why? Include the supporting source or evidence if relevant."></textarea></label>':'')+
 '<p class="hub-meta">Protected evidence labels, source links and interactive controls are not editable. Approved changes affect the presentation only.</p><div class="hub-actions"><button class="hub-button primary" type="submit">'+(own?"Review and choose audience":"Submit for owner review")+'</button><span data-gov-error role="status"></span></div></form>',root=>{
 const form=root.querySelector("form"),f=form.elements,err=root.querySelector("[data-gov-error]");
 if(f.field)f.field.onchange=()=>{const box=root.querySelector("[data-gov-replacement]"),has=f.field.value!=="";box.hidden=!has;if(has)f.replacement.value=fields[Number(f.field.value)].value};
 f.noteAction.onchange=()=>root.querySelector("[data-gov-note-field]").hidden=f.noteAction.value!=="add";
 form.onsubmit=e=>{e.preventDefault();if(own?!owner():!contributor())return;try{const changes={};if(f.visibility.value)changes.hidden=f.visibility.value==="hide";
  for(const key of ["width","height","chartWidth"]){if(f[key]&&f[key].value!==""){const v=Number(f[key].value),min=key==="width"?25:key==="chartWidth"?50:70,max=key==="height"?1800:100;if(v!==0&&(v<min||v>max))throw Error("Enter "+key+" between "+min+" and "+max+", or 0 to reset.");changes[key]=v===0?null:v}}
  if(f.heightMode?.value)changes.heightMode=f.heightMode.value;if(f.table?.checked)changes.table=el._hubCaptureDimensions();if(f.tableReset?.checked)changes.table=null;
  if(f.field&&f.field.value!==""){const a=fields[Number(f.field.value)];changes.text={[a.id]:{original:a.text,value:f.replacement.value}}}
  if(f.noteAction.value==="add"){if(!f.note.value.trim())throw Error("Enter the note.");changes.note=f.note.value.trim()}else if(f.noteAction.value==="remove")changes.note=null;
  if(!Object.keys(changes).length)throw Error("Choose at least one change.");
  if(own)chooseAudience(item.target,changes);else{const out=save(s=>M.addRequest(s,actor(),item.target,changes,f.reason.value,time()));if(!out.ok)throw Error(out.error);finish("Request submitted to the local owner review queue.")}
 }catch(errObj){err.textContent=errObj.message||String(errObj)}}
 })
}
function chooseAudience(target,patch,request=null){
 if(!owner())return;
 show("Publish changes — choose audience",()=>banner+'<div class="gov-target"><h3>'+escText(target.title)+'</h3><ul>'+descriptions(patch).map(t=>'<li>'+escText(t)+'</li>').join("")+'</ul></div><form data-gov-publish class="gov-form"><fieldset class="gov-audiences"><legend>Who should receive this change?</legend>'+M.SCOPES.map(scope=>'<label class="gov-audience"><input type="radio" name="audience" value="'+scope+'" required><span><strong>'+escText(M.scopeLabels[scope])+'</strong><small>'+escText(({self:"Only your named Hub Owner profile in this browser.",all:"Hub Owners, Contributors and Viewers.",contributor:"Only Contributor access profiles.",viewer:"Only Viewer access profiles."})[scope])+'</small></span></label>').join("")+'</fieldset>'+(request?'<label class="hub-field">Review comment (optional)<textarea name="comment" maxlength="4000" rows="2"></textarea></label>':'')+'<button class="hub-button primary" type="submit">'+(request?"Approve and publish":"Save changes")+'</button><span data-gov-error role="status"></span></form>',root=>{
 const form=root.querySelector("form");form.onsubmit=e=>{e.preventDefault();if(!owner())return;const scope=new FormData(form).get("audience");const result=save(s=>request?M.review(s,actor(),request.id,true,scope,form.elements.comment.value,time(),patch):M.addChange(s,actor(),target,patch,scope,time()));if(!result.ok){root.querySelector("[data-gov-error]").textContent=result.error;return}finish("Saved for "+M.scopeLabels[scope]+".")}
 })
}
function requests(){
 if(!owner()&&!contributor())return;state=read();const list=state.requests.filter(q=>owner()||q.author.profile===actor().profile).slice().reverse();
 show(owner()?"Contributor request inbox":"My change requests",()=>banner+(list.length?'<div class="gov-requests">'+list.map(q=>'<article><div class="gov-request-header"><strong>'+escText(q.target.title)+'</strong><span>'+escText(q.status)+'</span></div><p class="hub-meta">'+escText(q.author.name+" · "+q.target.domain+" · "+q.target.route+" · "+q.at)+'</p><p>'+escText(q.reason)+'</p><ul>'+descriptions(q.patch).map(v=>'<li>'+escText(v)+'</li>').join("")+'</ul>'+(q.status!=="Pending"?'<p class="hub-meta">'+escText(q.reviewer+" · "+(q.audience?M.scopeLabels[q.audience]:"Rejected")+" · "+(q.reviewComment||"No comment"))+'</p>':owner()?'<button class="hub-button" data-review="'+escText(q.id)+'">Review request →</button>':'')+'</article>').join("")+'</div>':'<p>No requests in this browser profile.</p>'),root=>root.querySelectorAll("[data-review]").forEach(b=>b.onclick=()=>reviewRequest(list.find(q=>q.id===b.dataset.review))))
}
function reviewRequest(q){
 if(!owner()||!q||q.status!=="Pending")return;
 show("Review contributor request",()=>banner+'<div class="gov-target"><h3>'+escText(q.target.title)+'</h3><p>'+escText(q.target.domain+" · "+q.target.route+" · "+q.target.path)+'</p><p><strong>Requested by:</strong> '+escText(q.author.name)+'</p><p>'+escText(q.reason)+'</p><h4>Proposed modification</h4><ul>'+descriptions(q.patch).map(v=>'<li>'+escText(v)+'</li>').join("")+'</ul></div><p>Approval publishes only the proposed change to the audience you select next. A text replacement is applied only if the original text still matches.</p><div class="hub-actions"><button class="hub-button primary" data-approve>Approve · choose audience</button><button class="hub-button" data-reject>Reject request</button></div>',root=>{
 root.querySelector("[data-approve]").onclick=()=>chooseAudience(q.target,q.patch,q);
 root.querySelector("[data-reject]").onclick=()=>show("Reject change request",()=>'<form class="gov-form"><label class="hub-field">Review reason<textarea name="reason" required rows="3" maxlength="4000"></textarea></label><button class="hub-button primary" type="submit">Confirm rejection</button><span data-gov-error></span></form>',box=>box.querySelector("form").onsubmit=e=>{e.preventDefault();if(!owner())return;const result=save(s=>M.review(s,actor(),q.id,false,null,e.currentTarget.elements.reason.value,time()));if(!result.ok){box.querySelector("[data-gov-error]").textContent=result.error;return}finish("Request rejected.")})
 })
}
function published(){
 if(!owner())return;state=read();const list=state.changes.slice().reverse(),audit=state.audit.slice(-30).reverse();
 show("Published changes & audit",()=>banner+'<h3>Scoped changes</h3><p>Undo any saved change to restore the previous applicable configuration. Changes are applied chronologically, field by field.</p><div class="gov-requests">'+(list.length?list.map(c=>'<article><div class="gov-request-header"><strong>'+escText(c.target.title)+'</strong><span>'+escText(c.revokedAt?"Revoked":M.scopeLabels[c.scope])+'</span></div><p class="hub-meta">'+escText(c.target.domain+" · "+c.target.route+" · "+c.author.name+" · "+c.at)+'</p><ul>'+descriptions(c.patch).map(v=>'<li>'+escText(v)+'</li>').join("")+'</ul>'+(!c.revokedAt?'<button class="hub-button" data-undo="'+escText(c.id)+'">Undo this published change</button>':'')+'</article>').join(""):'<p>No published changes.</p>')+'</div><h3>Recent activity</h3><div class="gov-audit">'+(audit.length?audit.map(a=>'<div><strong>'+escText(a.action)+'</strong><small>'+escText(a.actor+" · "+a.at+" · "+(a.details.target||a.details.id||""))+'</small></div>').join(""):'<p>No activity recorded.</p>')+'</div>',root=>root.querySelectorAll("[data-undo]").forEach(b=>b.onclick=()=>{const c=list.find(x=>x.id===b.dataset.undo);show("Undo published change",()=>'<p>Restore the previous configuration for '+escText(M.scopeLabels[c.scope])+' for '+escText(c.target.title)+'?</p><button class="hub-button primary" data-confirm-undo>Confirm undo</button><span data-gov-error></span>',box=>box.querySelector("[data-confirm-undo]").onclick=()=>{const out=save(s=>M.revoke(s,actor(),c.id,time()));if(!out.ok){box.querySelector("[data-gov-error]").textContent=out.error;return}finish("Published change revoked.")})}))
}
// Suppress indexed records belonging to restricted routes and exact hidden tile titles in presentation-layer retrieval.
window.hubGovernanceFilterEvidence=function(records){const a=actor(),hiddenTitles=new Set(state.changes.filter(c=>c.target.domain===currentDomain&&M.resolve(state,c.target.key,a).hidden&&c.target.kind!=="Page").map(c=>normalized(c.target.title).toLowerCase()));return records.filter(n=>{const r=n.govRoute;if(r&&!M.routeAllowed(state,currentDomain,r,a))return false;if(n.govComponentKey&&M.resolve(state,n.govComponentKey,a).hidden)return false;if(r&&baseScope){const [t,id]=r.split("/");if(!baseScope(t,id))return false;}return !hiddenTitles.has(normalized(n.title).toLowerCase())})};
window.hubGovernanceFilterSignals=function(records){if(!allowed("ci","news-alerts"))return [];return window.hubGovernanceFilterEvidence(records)};
const baseDocs=repoDomainDocs;repoDomainDocs=function(){const map={"Industry Overview":"industry","News & Alerts":"ci/news-alerts","Company Profiles":"ci/company-profiles","Product & Portfolio":"ci/product-portfolio","Voice of Customer":"pmr/voc","Voice of Experts":"pmr/expert-interviews","Survey Analytics":"pmr/quant-surveys","Reports & Deliverables":"reports","Project Tracker":"projects"};return window.hubGovernanceFilterEvidence(baseDocs().map(d=>({...d,govRoute:map[d.workstream]})))};
if(!app.classList.contains("hidden"))renderCurrentPage();
})();