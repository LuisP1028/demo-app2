(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))c(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&c(s)}).observe(document,{childList:!0,subtree:!0});function o(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function c(r){if(r.ep)return;r.ep=!0;const a=o(r);fetch(r.href,a)}})();let m=0;const i=(e,t={})=>{const{pearls:o=!1,foam:c=!1,lid:r=!1}=t,a=`cup${++m}`,s=`g-${a}`,n=`c-${a}`,g=o?`
      <g clip-path="url(#${n})">
        ${o.map(l=>`<circle cx="${l.x}" cy="${l.y}" r="${l.r}" fill="#141210" opacity="0.92"/>`).join("")}
      </g>`:"";return`
  <svg viewBox="0 0 120 140" role="img" aria-hidden="true" class="drink-art" focusable="false">
    <defs>
      <linearGradient id="${s}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${e}" stop-opacity="0.95"/>
        <stop offset="1" stop-color="${e}"/>
      </linearGradient>
      <clipPath id="${n}">
        <path d="M36 46 h48 l-6 78 a10 10 0 0 1 -10 9 h-16 a10 10 0 0 1 -10 -9 z"/>
      </clipPath>
    </defs>

    ${r?'<rect x="30" y="34" width="60" height="12" rx="6" fill="#141210"/>':""}
    <rect x="54" y="8" width="6" height="46" rx="3" fill="${e}"
      transform="rotate(8 57 31)"/>

    <!-- liquid -->
    <g clip-path="url(#${n})">
      <rect x="30" y="50" width="60" height="90" fill="url(#${s})"/>
      ${c?'<rect x="34" y="52" width="52" height="14" rx="7" fill="#ffffff" opacity="0.85"/>':""}
      ${g}
    </g>

    <!-- glass outline -->
    <path d="M36 46 h48 l-6 78 a10 10 0 0 1 -10 9 h-16 a10 10 0 0 1 -10 -9 z"
      fill="none" stroke="#141210" stroke-width="3" stroke-linejoin="round"/>
    <path d="M30 46 h60" stroke="#141210" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 62 l-2 44" stroke="#ffffff" stroke-width="3"
      stroke-linecap="round" opacity="0.5"/>
  </svg>`},d=[{x:44,y:118,r:5},{x:58,y:124,r:5},{x:72,y:118,r:5},{x:50,y:106,r:5},{x:66,y:106,r:5},{x:58,y:112,r:5}],y=[{id:"matcha-ceremony",name:"Ceremonial Matcha",category:"matcha",price:6.5,accent:"#3fa34d",description:"Stone-ground first-harvest matcha whisked to a fine foam. Earthy, clean, no bitterness.",art:i("#3fa34d",{foam:!0,lid:!0})},{id:"matcha-latte",name:"Matcha Cloud Latte",category:"matcha",price:7,accent:"#7bc86c",description:"Matcha over cold milk with a velvet cap of oat foam. Served iced, lightly sweetened.",art:i("#7bc86c",{foam:!0})},{id:"matcha-refresher",name:"Yuzu Matcha Refresher",category:"matcha",price:6.75,accent:"#a3d65c",description:"Matcha shaken with yuzu and sparkling water. Bright, tart, and green over ice.",art:i("#a3d65c")},{id:"boba-classic",name:"Brown Sugar Boba",category:"boba",price:7.25,accent:"#c08552",description:"Hand-roll milk tea with warm brown-sugar pearls. Caramel edges, chewy center.",art:i("#c08552",{pearls:d})},{id:"boba-taro",name:"Taro Cream Boba",category:"boba",price:7.5,accent:"#8e6bbf",description:"Real purple taro blended with fresh milk and tapioca. Nutty, floral, filling.",art:i("#8e6bbf",{pearls:d})},{id:"boba-strawberry",name:"Strawberry Boba Pop",category:"boba",price:7.5,accent:"#e05780",description:"Fresh strawberry and milk over ice with black-tapioca pearls. Tart and playful.",art:i("#e05780",{pearls:d})},{id:"tea-oolong",name:"Roasted Dan Cong Oolong",category:"tea",price:5.5,accent:"#d99e31",description:"Single-origin Phoenix oolong, charcoal-roasted. Honeyed orchid notes, warm gold.",art:i("#d99e31",{foam:!0,lid:!0})},{id:"tea-jasmine",name:"Jasmine Silver Needle",category:"tea",price:5,accent:"#e8d59a",description:"White tea layered with fresh jasmine. Pale, fragrant, and quiet.",art:i("#e8d59a",{lid:!0})},{id:"tea-hibiscus",name:"Hibiscus Cold Brew",category:"tea",price:5.75,accent:"#d64567",description:"Cold-steeped hibiscus and roseberry. Deep crimson, naturally tart, caffeine-free.",art:i("#d64567")}],b=e=>`$${e.toFixed(2)}`,p=document.getElementById("menu-grid"),w=document.getElementById("menu-empty"),f=Array.from(document.querySelectorAll(".chip[data-filter]"));function v(e){const t=document.createElement("li");return t.className="card",t.dataset.category=e.category,t.innerHTML=`
    <div class="card-visual">${e.art}</div>
    <p class="card-cat">${e.category}</p>
    <h3 class="card-name">
      <span>${e.name}</span>
      <span class="card-price">${b(e.price)}</span>
    </h3>
    <p class="card-desc">${e.description}</p>
  `,t}y.forEach(e=>p.appendChild(v(e)));function $(e){let t=0;for(const o of p.children){const c=e==="all"||o.dataset.category===e;o.hidden=!c,c&&(t+=1)}w.hidden=t>0}f.forEach(e=>{e.addEventListener("click",()=>{f.forEach(t=>{const o=t===e;t.classList.toggle("is-active",o),t.setAttribute("aria-pressed",String(o))}),$(e.dataset.filter)})});const x=document.querySelector("[data-header]"),h=()=>{x.classList.toggle("is-scrolled",window.scrollY>8)};window.addEventListener("scroll",h,{passive:!0});h();const u=Array.from(document.querySelectorAll(".site-nav a")),S=u.map(e=>document.querySelector(e.getAttribute("href"))).filter(Boolean),k=e=>{u.forEach(t=>t.classList.toggle("is-active",t.getAttribute("href")===`#${e}`))},E=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&k(t.target.id)},{rootMargin:"-40% 0px -55% 0px"});S.forEach(e=>E.observe(e));
