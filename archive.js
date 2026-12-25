(() => {
  const root=document.querySelector("[data-archive-root]"); if(!root)return;
  const lang=root.dataset.lang||"en", indexUrl=root.dataset.index||"issues/index.json";
  const $=id=>document.getElementById(id);
  const list=$("archiveResults"),search=$("archiveSearch"),year=$("archiveYear"),category=$("archiveCategory"),count=$("archiveCount");
  const labels=lang==="hi"?{read:"लेख पढ़ें ↗",empty:"इस खोज से मेल खाते लेख नहीं मिले।",error:"आर्काइव अभी लोड नहीं हो पाया।",years:"सभी वर्ष"}:{read:"READ ARTICLE ↗",empty:"No articles match these filters.",error:"The archive could not be loaded right now.",years:"All years"};
  let entries=[];
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function render(){
    const q=(search?.value||"").trim().toLocaleLowerCase(),y=year?.value||"all",cat=category?.value||"all";
    const found=entries.filter(x=>{
      const hay=[x.title,x.summary,...(x.tags||[])].join(" ").toLocaleLowerCase(),tags=(x.tags||[]).join(" ").toLowerCase();
      const match=cat==="all"||(cat==="india"&&/india markets|nifty|sensex|market close|market pulse|market rally|fii|dii|sector/.test(tags))||(cat==="economy"&&/india economy|rbi|gdp|inflation|cpi|wpi|iip|pmi|fiscal|repo rate|banking liquidity/.test(tags))||(cat==="global"&&/global macro|global markets|federal reserve|fomc|us rates|us inflation|treasury|trade|unemployment|global rates/.test(tags))||(cat==="commodities"&&/rupee|usd|crude|brent|gold|silver|dollar|commodit|currency|bond yields/.test(tags));
      return (y==="all"||String(x.date).startsWith(y))&&(!q||hay.includes(q))&&match;
    }).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
    if(count)count.textContent=lang==="hi"?"कुल "+found.length+" लेख":found.length+" ARTICLES";
    if(!found.length){list.innerHTML='<div class="empty-state"><strong>'+labels.empty+'</strong></div>';return;}
    list.innerHTML=found.map(x=>'<a class="archive-card" href="'+esc(x.url)+'"><div class="archive-card-meta">'+esc(x.date)+' · '+esc((x.tags||[]).slice(0,4).join(" / "))+'</div><h3>'+esc(x.title)+'</h3><p>'+esc(x.summary)+'</p><span>'+labels.read+'</span></a>').join("");
  }
  fetch(indexUrl,{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("archive index unavailable");return r.json();}).then(data=>{
    entries=Array.isArray(data.issues)?data.issues:[];
    const years=[...new Set(entries.map(x=>String(x.date||"").slice(0,4)).filter(Boolean))].sort().reverse();
    if(year)year.innerHTML='<option value="all">'+labels.years+'</option>'+years.map(y=>'<option value="'+esc(y)+'">'+esc(y)+'</option>').join("");
    [search,year,category].forEach(el=>el&&el.addEventListener(el===search?"input":"change",render));render();
  }).catch(()=>{list.innerHTML='<div class="empty-state"><strong>'+labels.error+'</strong></div>';});
})();