const $ = (s) => document.querySelector(s);
const now = new Date();
$('#yearNow').textContent = now.getFullYear();
$('#todayLabel').textContent = now.toLocaleDateString('en-IN',{weekday:'short',day:'2-digit',month:'short',year:'numeric'}).toUpperCase();
$('#menuToggle').addEventListener('click',()=>{const nav=$('#mainNav');const open=nav.classList.toggle('open');$('#menuToggle').setAttribute('aria-expanded',String(open));});
fetch('issues/index.json?v=20261209-fed1',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('No archive index');return r.json()}).then(data=>{
 const issues=Array.isArray(data.issues)?data.issues:[];
 const sorted=[...issues].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 const latest=$('#featuredIssues');
 if(latest){
  latest.replaceChildren();
  sorted.slice(0,2).forEach(x=>{
   const a=document.createElement('a');a.className='featured-issue';a.href=x.url;
   const meta=document.createElement('div');meta.className='archive-meta';meta.textContent=(x.date||'')+' · '+(x.tags||[]).slice(0,3).join(' / ');
   const h=document.createElement('h3');h.textContent=x.title||'Market Brief';
   const p=document.createElement('p');p.textContent=x.summary||'Open this published edition.';
   const link=document.createElement('span');link.className='read-link';link.textContent='READ THE EDITION ↗';
   a.append(meta,h,p,link);latest.append(a);
  });
  if(!sorted.length)latest.innerHTML='<div class="empty-state"><strong>No published editions yet.</strong><p>The latest verified briefing will appear here.</p></div>';
  const tag=$('#editionDate');if(tag&&sorted[0])tag.textContent='LATEST · '+sorted[0].date;
 }
 const years=[...new Set(issues.map(x=>String(x.date||'').slice(0,4)).filter(Boolean))].sort().reverse();
 years.forEach(y=>{const o=document.createElement('option');o.value=y;o.textContent=y;$('#yearFilter').append(o)});
 function render(){const q=$('#searchInput').value.toLowerCase().trim(),year=$('#yearFilter').value;const found=issues.filter(x=>(year==='all'||String(x.date).startsWith(year))&&(`${x.title} ${x.summary} ${(x.tags||[]).join(' ')}`.toLowerCase().includes(q))).sort((a,b)=>b.date.localeCompare(a.date));const root=$('#archiveList');root.replaceChildren();if(!found.length){root.innerHTML='<div class="empty-state"><span>⌕</span><strong>No matching editions.</strong><p>Try another keyword or year.</p></div>';return}found.forEach(x=>{const a=document.createElement('a');a.className='archive-item';a.href=x.url;const left=document.createElement('div');const meta=document.createElement('div');meta.className='archive-meta';meta.textContent=`${x.date} · ${(x.tags||[]).join(' / ')}`;const h=document.createElement('h3');h.textContent=x.title;const p=document.createElement('p');p.textContent=x.summary;left.append(meta,h,p);const right=document.createElement('span');right.className='archive-meta';right.textContent='READ EDITION ↗';a.append(left,right);root.append(a)})}
 $('#searchInput').addEventListener('input',render);$('#yearFilter').addEventListener('change',render);render();
}).catch(()=>{const latest=$('#featuredIssues');if(latest)latest.innerHTML='<a class="featured-issue" href="issues/2026-12-09-fed-policy-outlook.html"><div class="archive-meta">2026-12-09 · GLOBAL MACRO / FEDERAL RESERVE</div><h3>The Fed’s December 2026 Decision: Dollar, Gold, Treasury Yields and the US Growth–Inflation Trade-off</h3><p>Data-led analysis of the Fed decision and its impact channels.</p><span class="read-link">READ THE EDITION ↗</span></a><a class="featured-issue" href="issues/2026-12-09-market-wrap.html"><div class="archive-meta">2026-12-09 · INDIA MARKETS</div><h3>Markets edge higher as IT leads, but Fed uncertainty keeps investors cautious</h3><p>Latest Indian market wrap.</p><span class="read-link">READ THE EDITION ↗</span></a>';const archive=$('#archiveList');if(archive)archive.innerHTML='<div class="empty-state"><strong>Archive feed temporarily unavailable.</strong><p>The latest editions are available above and in Recent Editions.</p></div>';});
