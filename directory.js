(() => {
 const root=document.querySelector("[data-directory]"); if(!root)return;
 const lang=root.dataset.lang||"en",category=root.dataset.category||"india",url=root.dataset.index||"../issues/index.json";
 const list=document.getElementById("directoryResults"),prefix=root.dataset.articlePrefix||"../",read=lang==="hi"?"लेख पढ़ें ↗":"READ ARTICLE ↗";
 const rules={india:/india markets|nifty|sensex|market close|market pulse|market rally|fii|dii|sector|banks/,economy:/india economy|rbi|gdp|inflation|cpi|wpi|iip|pmi|fiscal|repo rate|banking liquidity/,global:/global macro|global markets|federal reserve|fomc|us rates|us inflation|treasury|trade|unemployment|global rates/,commodities:/rupee|usd|crude|brent|gold|silver|dollar|commodit|currency|bond yields/};
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 fetch(url,{cache:"no-store"}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
  const re=rules[category]||/.*/,found=(data.issues||[]).filter(x=>re.test((x.tags||[]).join(" ").toLowerCase())).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  list.innerHTML=found.map(x=>'<a class="archive-card" href="'+esc(x.url.startsWith('../')?x.url:prefix+x.url)+'"><div class="archive-card-meta">'+esc(x.date)+' · '+esc((x.tags||[]).slice(0,4).join(" / "))+'</div><h3>'+esc(x.title)+'</h3><p>'+esc(x.summary)+'</p><span>'+read+'</span></a>').join("")||'<div class="empty-state"><strong>'+(lang==="hi"?"इस विषय में अभी लेख उपलब्ध नहीं हैं।":"No articles are listed in this topic yet.")+'</strong></div>';
 }).catch(()=>{list.innerHTML='<div class="empty-state"><strong>'+(lang==="hi"?"लेख सूची लोड नहीं हो सकी।":"The article list could not be loaded.")+'</strong></div>';});
})();