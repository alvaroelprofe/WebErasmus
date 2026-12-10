(() => {
  "use strict";
  const root = document.querySelector("[data-videoteca]");
  if (!root) return;
  const videos = (window.videotecaVideos || []).filter(v => /^[A-Za-z0-9_-]{11}$/.test(v.youtubeId));
  const $ = sel => root.querySelector(sel);
  const grid = $("[data-grid]"), filters = $("[data-filters]"), search = $("[data-search]");
  const dialog = $("[data-dialog]"), player = $("[data-player]"), youtubeLink = $("[data-youtube]");
  const messages = {
  "es": {
    "eu": "Unión Europea",
    "project": "PROYECTO ERASMUS · EDUCACIÓN DIGITAL",
    "hero": "Aprende a utilizar la tecnología",
    "intro": "Tutoriales creados por el alumnado para ayudar a todas las personas a desenvolverse en el mundo digital con mayor autonomía, confianza y seguridad.",
    "library": "VIDEOTECA",
    "question": "¿Qué quieres aprender?",
    "search": "Buscar vídeos",
    "placeholder": "Por ejemplo: cita médica, PDF, seguridad…",
    "filters": "Filtrar por categoría",
    "all": "Todos",
    "one": " vídeo",
    "many": " vídeos",
    "empty": "No hay vídeos que coincidan con tu búsqueda.",
    "preview": "Vista previa no disponible",
    "watch": "Ver vídeo",
    "close": "Cerrar vídeo",
    "youtube": "Abrir en YouTube ↗",
    "notice": "Las miniaturas proceden de YouTube. El reproductor externo se carga al abrir el vídeo.",
    "footer": "WebErasmus · Aprendizaje digital para todas las personas.",
    "flag": "Bandera de la Unión Europea",
    "pageTitle": "WebErasmus · Aprende a utilizar la tecnología"
  },
  "en": {
    "eu": "European Union",
    "project": "ERASMUS PROJECT · DIGITAL EDUCATION",
    "hero": "Learn how to use technology",
    "intro": "Tutorials created by students to help everyone navigate the digital world with greater independence, confidence and safety.",
    "library": "VIDEO LIBRARY",
    "question": "What would you like to learn?",
    "search": "Search videos",
    "placeholder": "For example: medical appointment, PDF, safety…",
    "filters": "Filter by category",
    "all": "All",
    "one": " video",
    "many": " videos",
    "empty": "No videos match your search.",
    "preview": "Preview unavailable",
    "watch": "Watch video",
    "close": "Close video",
    "youtube": "Open on YouTube ↗",
    "notice": "Thumbnails are provided by YouTube. The external video player loads when you open a video.",
    "footer": "WebErasmus · Digital learning for everyone.",
    "flag": "European Union flag",
    "pageTitle": "WebErasmus · Learn how to use technology"
  }
};
  const categoryEnglish = {
  "Redes sociales": "Social media",
  "Seguridad digital": "Digital safety",
  "Accesibilidad": "Accessibility",
  "Trámites digitales": "Online services",
  "Salud digital": "Digital health"
};
  let language="es", category="", opener=null;
  try { const saved=localStorage.getItem("weberasmus-language"); if(saved==="en"||saved==="es")language=saved; } catch {}
  const t=key=>messages[language][key];
  const localized=v=>language==="en"&&v.en?{...v,...v.en}:v;
  const categoryName=cat=>language==="en"?(categoryEnglish[cat]||videos.find(v=>v.category===cat&&v.en)?.en.category||cat):cat;
  const normalize = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const make = (tag, cls, value) => {const node=document.createElement(tag); if(cls)node.className=cls; if(value!==undefined)node.textContent=value; return node;};
  const categories = [...new Set(videos.map(v=>v.category))];
  function renderFilters(){
    filters.replaceChildren();
    const sorted=[...categories].sort((a,b)=>categoryName(a).localeCompare(categoryName(b),language));
    for(const cat of ["",...sorted]){
      const b=make("button","vi-filter",cat?categoryName(cat):t("all")); b.type="button"; b.dataset.category=cat; b.setAttribute("aria-pressed",String(cat===category));
      b.addEventListener("click",()=>{category=cat; for(const item of filters.children)item.setAttribute("aria-pressed",String(item.dataset.category===cat)); render();});
      filters.append(b);
    }
  }
  function applyLanguage(){
    root.lang=language;
    if(document.querySelector("body > main[data-videoteca]")===root){document.documentElement.lang=language;document.title=t("pageTitle");}
    for(const el of root.querySelectorAll("[data-i18n]"))el.textContent=t(el.dataset.i18n);
    for(const b of root.querySelectorAll("[data-lang]"))b.setAttribute("aria-pressed",String(b.dataset.lang===language));
    search.placeholder=t("placeholder");
    filters.setAttribute("aria-label",t("filters"));
    $(".vi-close").setAttribute("aria-label",t("close"));
    $(".vi-eu-flag").setAttribute("aria-label",t("flag"));
    renderFilters();render();
  }
  for(const b of root.querySelectorAll("[data-lang]"))b.addEventListener("click",()=>{
    if(language===b.dataset.lang)return;
    language=b.dataset.lang;
    try{localStorage.setItem("weberasmus-language",language);}catch{}
    applyLanguage();
  });
  function openVideo(v,button) {
    v=localized(v); opener=button; player.replaceChildren(); $("#vi-dialog-title").textContent=v.title; $("[data-dialog-desc]").textContent=v.description;
    const frame=make("iframe"); frame.src="https://www.youtube-nocookie.com/embed/"+v.youtubeId+"?hl="+language+(language==="en"?"&cc_lang_pref=en&cc_load_policy=1":""); frame.title=v.title;
    frame.allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"; frame.allowFullscreen=true; frame.referrerPolicy="strict-origin-when-cross-origin"; player.append(frame);
    youtubeLink.href="https://www.youtube.com/watch?v="+v.youtubeId; dialog.showModal();
  }
  function render() {
    const words=normalize(search.value).trim().split(/\s+/).filter(Boolean);
    const result=videos.filter(v=>(!category||v.category===category)&&words.every(w=>normalize([v.title,v.category,v.description,v.en?.title,v.en?.category,v.en?.description].join(" ")).includes(w)));
    $("[data-count]").textContent=result.length+(result.length===1?t("one"):t("many"));
    grid.replaceChildren();
    if(!result.length){grid.append(make("p","vi-empty",t("empty")));return;}
    for(const original of result){
      const v=localized(original);
      const card=make("article","vi-card"),thumb=make("div","vi-thumb");
      thumb.setAttribute("aria-hidden","true");
      const image=make("img","vi-thumbnail");
      image.alt=""; image.width=320; image.height=180; image.decoding="async";
      image.style.cssText="display:block;width:100%;height:100%;object-fit:cover;position:absolute;inset:0";
      const fallback=make("span","vi-thumbnail-fallback",t("preview"));
      fallback.hidden=true;
      const sources=[
        "https://i.ytimg.com/vi/"+v.youtubeId+"/mqdefault.jpg",
        "https://i.ytimg.com/vi/"+v.youtubeId+"/hqdefault.jpg",
        "https://img.youtube.com/vi/"+v.youtubeId+"/0.jpg"
      ];
      let attempt=0;
      function nextThumbnail(){
        attempt++;
        if(attempt<sources.length) image.src=sources[attempt];
        else {image.hidden=true;fallback.hidden=false;}
      }
      image.addEventListener("error",nextThumbnail);
      image.addEventListener("load",()=>{if(image.naturalWidth<=120)nextThumbnail();});
      image.src=sources[0];
      thumb.append(image,fallback,make("span","vi-play","▶"));
      const body=make("div","vi-card-body");body.append(make("span","vi-category",v.category),make("h3","",v.title),make("p","vi-card-desc",v.description));
      const b=make("button","vi-open",t("watch")+" →");b.type="button";b.setAttribute("aria-label",t("watch")+": "+v.title);b.addEventListener("click",()=>openVideo(v,b));body.append(b);card.append(thumb,body);grid.append(card);
    }
  }
  search.addEventListener("input",render);
  $(".vi-close").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",()=>{player.replaceChildren(); if(opener)opener.focus();});
  applyLanguage();
})();
