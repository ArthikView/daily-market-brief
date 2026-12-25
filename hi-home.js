(() => {
 const root=document.getElementById("hiLatestIssues");
 if(!root)return;
 const count=document.getElementById("hiEditionDate");
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 fetch("issues/index.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
  const items=(data.issues||[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  root.innerHTML=items.slice(0,2).map(x=>'<a class="hi-issue" href="'+esc(x.url)+'"><span>'+esc(x.date)+' · दैनिक संस्करण</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.summary)+'</p><span>पूरा विश्लेषण पढ़ें ↗</span></a>').join("");
  if(count&&items[0])count.textContent="नवीनतम · "+items[0].date;
 }).catch(()=>{root.insertAdjacentHTML("beforeend",'<p class="section-sub">नवीनतम लेख अभी लोड नहीं हो सके। <a href="archive.html">पूरा आर्काइव खोलें ↗</a></p>');});
})();