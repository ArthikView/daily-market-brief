const $=s=>document.querySelector(s);
const now=new Date();
const yearNode=$("#yearNow"),dateNode=$("#todayLabel");
if(yearNode)yearNode.textContent=now.getFullYear();
if(dateNode)dateNode.textContent=now.toLocaleDateString("en-IN",{weekday:"short",day:"2-digit",month:"short",year:"numeric"}).toUpperCase();
const toggle=$("#menuToggle"),nav=$("#mainNav");
if(toggle&&nav)toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});
fetch("issues/index.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Archive index unavailable");return r.json();}).then(data=>{
 const issues=Array.isArray(data.issues)?data.issues:[],sorted=[...issues].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 const latest=$("#featuredIssues");
 if(latest){latest.replaceChildren();sorted.slice(0,2).forEach(x=>{const a=document.createElement("a");a.className="featured-issue";a.href=x.url;const meta=document.createElement("div");meta.className="archive-meta";meta.textContent=(x.date||"")+" · "+(x.tags||[]).slice(0,3).join(" / ");const h=document.createElement("h3");h.textContent=x.title||"Market Brief";const p=document.createElement("p");p.textContent=x.summary||"Open this published edition.";const link=document.createElement("span");link.className="read-link";link.textContent="READ THE EDITION ↗";a.append(meta,h,p,link);latest.append(a);});if(!sorted.length)latest.innerHTML='<div class="empty-state"><strong>No published editions yet.</strong></div>';const tag=$("#editionDate");if(tag&&sorted[0])tag.textContent="LATEST · "+sorted[0].date;}
 const search=$("#searchInput"),year=$("#yearFilter"),root=$("#archiveList");
 if(!search||!year||!root)return;
 const years=[...new Set(issues.map(x=>String(x.date||"").slice(0,4)).filter(Boolean))].sort().reverse();
 year.innerHTML='<option value="all">All years</option>'+years.map(y=>'<option value="'+y+'">'+y+'</option>').join("");
 function render(){const q=search.value.toLowerCase().trim(),y=year.value;const found=issues.filter(x=>(y==="all"||String(x.date).startsWith(y))&&([x.title,x.summary,...(x.tags||[])].join(" ").toLowerCase().includes(q))).sort((a,b)=>String(b.date).localeCompare(String(a.date)));root.replaceChildren();if(!found.length){root.innerHTML='<div class="empty-state"><strong>No matching editions.</strong><p>Try another keyword or year.</p><a href="archive.html">Open the complete archive ↗</a></div>';return;}found.forEach(x=>{const a=document.createElement("a");a.className="archive-item";a.href=x.url;const left=document.createElement("div"),meta=document.createElement("div");meta.className="archive-meta";meta.textContent=x.date+" · "+(x.tags||[]).slice(0,5).join(" / ");const h=document.createElement("h3");h.textContent=x.title;const p=document.createElement("p");p.textContent=x.summary;left.append(meta,h,p);const right=document.createElement("span");right.className="archive-meta";right.textContent="READ EDITION ↗";a.append(left,right);root.append(a);});}
 search.addEventListener("input",render);year.addEventListener("change",render);render();
}).catch(()=>{const latest=$("#featuredIssues");if(latest)latest.innerHTML='<div class="empty-state"><strong>Archive feed temporarily unavailable.</strong><p><a href="archive.html">Open the complete archive ↗</a></p></div>';const root=$("#archiveList");if(root)root.innerHTML='<div class="empty-state"><strong>Archive feed temporarily unavailable.</strong><p><a href="archive.html">Open the complete archive ↗</a></p></div>';});
