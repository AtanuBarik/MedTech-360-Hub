/* Local governance policy model. No authentication or cross-device synchronization is implied. */
(function(root){
"use strict";
const SCOPES=["self","all","contributor","viewer"],ROLES=["Hub Owner","Contributor","Viewer"];
const scopeLabels={self:"Myself only",all:"All access types",contributor:"Contributors only",viewer:"Viewers only"};
const empty=()=>({version:1,revision:0,changes:[],requests:[],audit:[]});
const str=(v,n=4000)=>typeof v==="string"?v.slice(0,n):"";
const limit=(v,a,b)=>Number.isFinite(v)?Math.min(b,Math.max(a,v)):null;
function actor(name,role){const display=str(String(name||"MedTech team").trim(),70)||"MedTech team";return {name:display,profile:display.normalize("NFKC").toLowerCase(),role:ROLES.includes(role)?role:"Viewer"}}
function target(t){if(!t||typeof t.key!=="string"||!t.key||typeof t.domain!=="string"||typeof t.route!=="string")throw Error("Invalid target");return {key:str(t.key,600),domain:str(t.domain,180),route:str(t.route,120),kind:str(t.kind,50),title:str(t.title,240),path:str(t.path,450),variant:str(t.variant,160)}}
function patch(p){if(!p||typeof p!=="object")throw Error("Invalid modification");const out={};
 if(typeof p.hidden==="boolean")out.hidden=p.hidden;
 if(p.width===null)out.width=null;else if(Number.isFinite(p.width))out.width=limit(p.width,25,100);
 if(p.height===null)out.height=null;else if(Number.isFinite(p.height))out.height=limit(p.height,70,1800);
 if(["minimum","fixed"].includes(p.heightMode))out.heightMode=p.heightMode;
 if(p.chartWidth===null)out.chartWidth=null;else if(Number.isFinite(p.chartWidth))out.chartWidth=limit(p.chartWidth,50,100);
 if(p.note===null)out.note=null;else if(typeof p.note==="string")out.note=str(p.note,4000);
 if(p.text&&typeof p.text==="object"){const a=Object.create(null);for(const [k,v] of Object.entries(p.text).slice(0,100)){if(/^[a-z0-9-]{1,80}$/i.test(k)&&v&&typeof v.original==="string"&&typeof v.value==="string")a[k]={original:str(v.original,12000),value:str(v.value,12000)}}if(Object.keys(a).length)out.text=a}
 if(p.table===null)out.table=null;else if(p.table&&typeof p.table.signature==="string"&&Array.isArray(p.table.columns)&&Array.isArray(p.table.rows)){out.table={signature:str(p.table.signature,5000),columns:p.table.columns.slice(0,120).map(v=>limit(Number(v),90,720)||110),rows:p.table.rows.slice(0,3000).filter(x=>x&&typeof x.key==="string").map(x=>({key:str(x.key,120),height:limit(Number(x.height),40,1800)||40}))}}
 return out
}
function load(raw){if(!raw)return empty();try{const x=typeof raw==="string"?JSON.parse(raw):raw;if(x.version!==1||!Array.isArray(x.changes)||!Array.isArray(x.requests)||!Array.isArray(x.audit))return empty();return {version:1,revision:Number.isSafeInteger(x.revision)?x.revision:0,changes:x.changes.filter(c=>c&&SCOPES.includes(c.scope)&&c.target?.key&&c.author?.profile&&c.patch).slice(-3000),requests:x.requests.filter(q=>q&&q.target?.key&&q.author?.profile&&["Pending","Approved","Rejected"].includes(q.status)).slice(-3000),audit:x.audit.slice(-5000)}}catch{return empty()}}
function matches(c,a){return !c.revokedAt&&(c.scope==="all"||c.scope==="self"&&a.role==="Hub Owner"&&a.profile===c.author.profile||c.scope==="contributor"&&a.role==="Contributor"||c.scope==="viewer"&&a.role==="Viewer")}
function resolve(s,key,a){const out={};for(const c of s.changes){if(c.target.key!==key||!matches(c,a))continue;for(const [k,v] of Object.entries(c.patch)){if(k==="text")out.text={...(out.text||{}),...v};else out[k]=v}}return out}
function pageKey(domain,route){return JSON.stringify(["page",domain,route])}
function routeAllowed(s,domain,route,a){const parts=route.split("/");return !resolve(s,pageKey(domain,parts[0]),a).hidden&&(parts.length<2||!resolve(s,pageKey(domain,route),a).hidden)}
function event(s,action,a,details,at){s.revision++;s.audit.push({revision:s.revision,action,actor:a.name,role:a.role,at,details});return s.revision}
function addChange(s,a,t,p,scope,at,requestId=null){if(a.role!=="Hub Owner")throw Error("Only a Hub Owner can publish changes.");if(!SCOPES.includes(scope))throw Error("Choose an audience.");const clean=patch(p);if(!Object.keys(clean).length)throw Error("No changes selected.");const dst=target(t),id="change-"+event(s,"Published change",a,{target:dst.title,scope,requestId},at);s.changes.push({id,target:dst,patch:clean,scope,author:a,at,requestId});return id}
function addRequest(s,a,t,p,reason,at){if(a.role!=="Contributor")throw Error("Only contributors submit content requests.");const dst=target(t),clean=patch(p);if(!Object.keys(clean).length)throw Error("Choose a proposed change.");if(!str(reason,4000).trim())throw Error("Explain why the change is needed.");const id="request-"+event(s,"Submitted request",a,{target:dst.title},at);s.requests.push({id,target:dst,patch:clean,reason:str(reason,4000),author:a,at,status:"Pending"});return id}
function review(s,a,id,approve,scope,comment,at,override){if(a.role!=="Hub Owner")throw Error("Only a Hub Owner can review requests.");const q=s.requests.find(x=>x.id===id);if(!q||q.status!=="Pending")throw Error("This request is no longer pending.");if(approve)q.changeId=addChange(s,a,q.target,override||q.patch,scope,at,q.id);q.status=approve?"Approved":"Rejected";q.reviewedAt=at;q.reviewer=a.name;q.reviewComment=str(comment,4000);q.audience=approve?scope:null;event(s,q.status+" request",a,{id,scope:q.audience},at);return q}
function revoke(s,a,id,at){if(a.role!=="Hub Owner")throw Error("Only a Hub Owner can undo published changes.");const c=s.changes.find(x=>x.id===id);if(!c||c.revokedAt)throw Error("Change is not active.");c.revokedAt=at;c.revokedBy=a.name;event(s,"Revoked change",a,{id,target:c.target.title,scope:c.scope},at)}
root.HUB_GOV_MODEL={SCOPES,ROLES,scopeLabels,empty,actor,target,patch,load,matches,resolve,pageKey,routeAllowed,addChange,addRequest,review,revoke};
})(typeof window!=="undefined"?window:globalThis);