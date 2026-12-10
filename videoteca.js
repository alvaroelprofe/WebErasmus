(() => {
  "use strict";
  const root = document.querySelector("[data-videoteca]");
  if (!root) return;
  const videos = (window.videotecaVideos || []).filter(v => /^[A-Za-z0-9_-]{11}$/.test(v.youtubeId));
  const $ = sel => root.querySelector(sel);
  const grid = $("[data-grid]"), filters = $("[data-filters]"), search = $("[data-search]");
  const dialog = $("[data-dialog]"), player = $("[data-player]"), youtubeLink = $("[data-youtube]");
  let category = "", opener = null;
  const normalize = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const make = (tag, cls, value) => {const node=document.createElement(tag); if(cls)node.className=cls; if(value!==undefined)node.textContent=value; return node;};
  const categories = [...new Set(videos.map(v=>v.category))].sort((a,b)=>a.localeCompare(b,"es"));
  for (const cat of ["",...categories]) {
    const b=make("button","vi-filter",cat||"Todos"); b.type="button"; b.dataset.category=cat; b.setAttribute("aria-pressed",String(cat===category));
    b.addEventListener("click",()=>{category=cat; for(const item of filters.children)item.setAttribute("aria-pressed",String(item.dataset.category===cat)); render();});
    filters.append(b);
  }
  function openVideo(v,button) {
    opener=button; player.replaceChildren(); $("#vi-dialog-title").textContent=v.title; $("[data-dialog-desc]").textContent=v.description;
    const frame=make("iframe"); frame.src="https://www.youtube-nocookie.com/embed/"+v.youtubeId; frame.title=v.title;
    frame.allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"; frame.allowFullscreen=true; frame.referrerPolicy="strict-origin-when-cross-origin"; player.append(frame);
    youtubeLink.href="https://www.youtube.com/watch?v="+v.youtubeId; dialog.showModal();
  }
  function render() {
    const words=normalize(search.value).trim().split(/\s+/).filter(Boolean);
    const result=videos.filter(v=>(!category||v.category===category)&&words.every(w=>normalize([v.title,v.category,v.description].join(" ")).includes(w)));
    $("[data-count]").textContent=result.length+(result.length===1?" vídeo":" vídeos");
    grid.replaceChildren();
    if(!result.length){grid.append(make("p","vi-empty","No hay vídeos que coincidan con tu búsqueda."));return;}
    for(const v of result){
      const card=make("article","vi-card"),thumb=make("div","vi-thumb");
      thumb.setAttribute("aria-hidden","true");
      const image=make("img","vi-thumbnail");
      image.alt=""; image.loading="lazy"; image.decoding="async"; image.referrerPolicy="no-referrer";
      const fallback=make("span","vi-thumbnail-fallback","Vista previa no disponible");
      fallback.hidden=true;
      image.addEventListener("error",()=>{
        if(!image.dataset.retried){image.dataset.retried="true";image.src="https://i.ytimg.com/vi/"+v.youtubeId+"/hqdefault.jpg";}
        else{image.hidden=true;fallback.hidden=false;}
      });
      image.src="https://i.ytimg.com/vi/"+v.youtubeId+"/mqdefault.jpg";
      thumb.append(image,fallback,make("span","vi-play","▶"));
      const body=make("div","vi-card-body");body.append(make("span","vi-category",v.category),make("h3","",v.title),make("p","vi-card-desc",v.description));
      const b=make("button","vi-open","Ver vídeo →");b.type="button";b.setAttribute("aria-label","Ver vídeo: "+v.title);b.addEventListener("click",()=>openVideo(v,b));body.append(b);card.append(thumb,body);grid.append(card);
    }
  }
  search.addEventListener("input",render);
  $(".vi-close").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",()=>{player.replaceChildren(); if(opener)opener.focus();});
  render();
})();
