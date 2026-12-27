const categories = ["Sneakers","Running Shoes","Casual Shoes","Sports Shoes","Slippers","Men's Fashion","Women's Fashion","Accessories","New Arrivals"];
const pageLoader=document.createElement("div");
pageLoader.className="page-loader";
pageLoader.innerHTML="<span>GAZMETEK</span>";
document.documentElement.appendChild(pageLoader);
window.addEventListener("load",()=>window.setTimeout(()=>pageLoader.classList.add("done"),420));
const seedProducts=[{
 id:"b0cKZ1cWe",
 name:"Men's Casual Running Shoes",
 brand:"GAZMETEK",
 price:350,
 oldPrice:null,
 category:"Running Shoes",
 image:"https://m.media-amazon.com/images/I/71wDPrVqWKL._AC_SL1500_.jpg",
 images:["https://m.media-amazon.com/images/I/71wDPrVqWKL._AC_SL1500_.jpg"],
 description:"Grey - 20257ORASPR22 SHOES - Lightweight, Comfortable, Water Resistant - Master Design3",
 details:"Availability: Check current availability on Amazon\nSeller: Amazon listing",
 affiliate:"https://link.amazon/B0cKZ1cWe",
 featured:true,
 newest:true,
 available:true,
 created:"2026-12-27"
},{
 id:"b09ytbzau",
 name:"Testa Toro M9 Men’s Lightweight",
 brand:"GAZMETEK",
 price:419,
 oldPrice:null,
 category:"Casual Shoes",
 image:"https://m.media-amazon.com/images/I/714CjCuaeiL._AC_SL1500_.jpg",
 images:["https://m.media-amazon.com/images/I/714CjCuaeiL._AC_SL1500_.jpg"],
 description:"Casual Sneakers - Breathable Mesh Design with Thick Sole",
 details:"Availability: Check current availability on Amazon\nSeller: Amazon listing",
 affiliate:"https://link.amazon/B09yTBZAU",
 featured:true,
 newest:true,
 available:true,
 created:"2026-12-27"
},{
 id:"b01uriv9z",
 name:"Now Shoes Men's Chunky",
 brand:"GAZMETEK",
 price:499,
 oldPrice:null,
 category:"Sneakers",
 image:"https://m.media-amazon.com/images/I/610sAVXpt0L._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
 images:["https://m.media-amazon.com/images/I/610sAVXpt0L._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock"],
 description:"Now Shoes Men's Chunky Lace-Up Sneakers POOM",
 details:"Availability: Check current availability on Amazon\nSeller: Amazon listing",
 affiliate:"https://link.amazon/B01uRiV9z",
 featured:true,
 newest:true,
 available:true,
 created:"2026-12-27"
},{
 id:"b0e3fimpw",
 name:"Testa Toro M1 Men’S Suede Sneaker",
 brand:"GAZMETEK",
 price:429,
 oldPrice:null,
 category:"Sneakers",
 image:"https://m.media-amazon.com/images/I/91IJEySJ9GL._AC_SL1500_.jpg",
 images:["https://m.media-amazon.com/images/I/91IJEySJ9GL._AC_SL1500_.jpg"],
 description:"Testa Toro M1 Men’S Suede Sneaker With Memory Foam – Lightweight & Stylish Everyday Shoe",
 details:"Availability: Check current availability on Amazon\nSeller: Amazon listing",
 affiliate:"https://link.amazon/B0e3fiMpW",
 featured:true,
 newest:true,
 available:true,
 created:"2026-12-27"
},{
 id:"b09iq7hii",
 name:"Activ mens ACTIV FASHION",
 brand:"GAZMETEK",
 price:995,
 oldPrice:1199,
 category:"Sneakers",
 image:"https://m.media-amazon.com/images/I/41gAFI5GdRL._AC_AIweblab1392912,T4_FMavif_SF1042.5,709.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
 images:["https://m.media-amazon.com/images/I/41gAFI5GdRL._AC_AIweblab1392912,T4_FMavif_SF1042.5,709.5_PQ65_.jpg?aicid=detailPage-mediaBlock"],
 description:"Activ mens ACTIV FASHION ST SHOES Sneaker",
 details:"Availability: Check current availability on Amazon\nSeller: Amazon listing",
 affiliate:"https://link.amazon/B09iq7HIi",
 featured:true,
 newest:true,
 available:true,
 created:"2026-12-27"
},{
 id:"b0djyzr9h",
 name:"Now Shoes Men's Lace-Up",
 brand:"GAZMETEK",
 price:299,
 oldPrice:null,
 category:"Casual Shoes",
 image:"https://m.media-amazon.com/images/I/719x4EvtzNL._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
 images:["https://m.media-amazon.com/images/I/719x4EvtzNL._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock"],
 description:"Now Shoes Men's Lace-Up Casual Sneakers, Breathable Mesh, Lightweight Walking Shoes",
 details:"Availability: Check current availability on Amazon\nSeller: Amazon listing",
 affiliate:"https://link.amazon/B0dJyZR9h",
 featured:true,
 newest:true,
 available:true,
 created:"2026-12-27"
},{
 id:"b02ggb6ss",
 name:"Men's Casual Sneaker",
 brand:"GAZMETEK",
 price:699,
 oldPrice:770,
 category:"Running Shoes",
 image:"https://m.media-amazon.com/images/I/81gl2-IugDL._AC_SL1500_.jpg",
 images:["https://m.media-amazon.com/images/I/81gl2-IugDL._AC_SL1500_.jpg"],
 description:"Made of Premium Quality Materials Fully Imported - Very Comfortable - Lightweight - Professional Design for Superior Foot Breathability",
 details:"Availability: Check current availability on Amazon\nSeller: Amazon listing",
 affiliate:"https://link.amazon/B02gGb6SS",
 featured:true,
 newest:true,
 available:true,
 created:"2026-12-27"
},{
 id:"b0hdkpeip",
 name:"KANAZ Men’s Suede Clog Slip",
 brand:"GAZMETEK",
 price:750,
 oldPrice:null,
 category:"Slippers",
 image:"https://m.media-amazon.com/images/I/71X-w1etDhL._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
 images:[
  "https://m.media-amazon.com/images/I/71X-w1etDhL._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
  "https://m.media-amazon.com/images/I/810MDHiwzeL._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock"
 ],
 colors:[
  {name:"Black",image:"https://m.media-amazon.com/images/I/71X-w1etDhL._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock",link:"https://link.amazon/B0hDKpeIP"},
  {name:"Brown",image:"https://m.media-amazon.com/images/I/810MDHiwzeL._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock",link:"https://link.amazon/B07Ku5oHZ"},
  {name:"Zitii",image:"https://m.media-amazon.com/images/I/81OsZZ2eNxL._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock",link:"https://link.amazon/B009h7fDK"},
  {name:"Havan",image:"https://m.media-amazon.com/images/I/81jsulLGRoL._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock",link:"https://link.amazon/B06BjTyCV"},
  {name:"Beige",image:"https://m.media-amazon.com/images/I/81h9NlWZT7L._AC_AIweblab1392912,T4_FMavif_SF1042.5,1042.5_PQ65_.jpg?aicid=detailPage-mediaBlock",link:"https://link.amazon/B0ipDeOYJ"},
  {name:"Grey",image:"https://m.media-amazon.com/images/I/81FFJeX5Q1L._AC_SL1500_.jpg",link:"https://link.amazon/B0eI25ujy"}
 ],
 description:"KANAZ Men’s Suede Clog Slip-On Comfort Slippers with Adjustable Strap – Casual Indoor/Outdoor Footwear MSAPPO",
 details:"Sizes: 41, 42, 43, 44, 45\nAvailability: Check current availability on Amazon\nSeller: Amazon listing",
 affiliate:"https://link.amazon/B0hDKpeIP",
 featured:true,
 newest:true,
 available:true,
 created:"2026-12-27"
}];
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
function getProducts(){const resetKey="gazmetek-catalog-reset-v11";if(localStorage.getItem(resetKey)!=="1"){localStorage.setItem("gazmetek-products",JSON.stringify(seedProducts));localStorage.setItem(resetKey,"1")}try{const raw=localStorage.getItem("gazmetek-products");if(raw===null)return seedProducts;const x=JSON.parse(raw);return Array.isArray(x)?x:seedProducts}catch{return seedProducts}}
function money(n){return new Intl.NumberFormat("en-EG",{style:"currency",currency:"EGP",maximumFractionDigits:0}).format(n)}
function discount(p){return p.oldPrice&&p.oldPrice>p.price?Math.round((1-p.price/p.oldPrice)*100):0}
function card(p){
 const d=discount(p);
 return `<article class="product-card"><a href="product.html?id=${encodeURIComponent(p.id)}"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async">${d?`<span class="badge">-${d}%</span>`:""}</div></a><div class="product-info"><div class="product-brand">${p.brand||"GAZMETEK"}</div><div class="product-name">${p.name}</div><div class="price">${money(p.price)}${p.oldPrice?`<span class="old-price">${money(p.oldPrice)}</span>`:""}</div><div class="card-actions"><a href="product.html?id=${encodeURIComponent(p.id)}">View Details</a><a class="buy" href="${p.affiliate}" target="_blank" rel="noopener noreferrer sponsored">Buy Now ↗</a></div></div></article>`
}
function initReveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.12});$$(".reveal").forEach(x=>io.observe(x))}
function initMenu(){const b=$(".menu-toggle"),n=$("#main-nav");if(b&&n)b.addEventListener("click",()=>{const o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)})}
function categoryGrid(){const grid=$("#category-grid");if(!grid)return;const featured=["Sneakers","Running Shoes","Casual Shoes","Accessories","Slippers"];const imgs=["1542291026-7eec264c27ff","1460353581641-37baddab0fa2","1560769629-975ec94e6a86","1553062407-98eeb64c6a62","1603487742131-4160ec999306"];grid.innerHTML=featured.map((c,i)=>`<a class="category-card" href="shop.html?category=${encodeURIComponent(c)}"><img src="https://images.unsplash.com/photo-${imgs[i]}?auto=format&fit=crop&w=700&q=80" alt="${c}" loading="lazy"><span>${c==="Slippers"?"Slipers":c}</span></a>`).join("")}
function initHome(){const ps=getProducts();const map={"featured-products":ps.filter(p=>p.featured).slice(0,4),"new-products":ps.filter(p=>p.newest).slice(0,4),"offer-products":ps.filter(p=>p.oldPrice&&p.oldPrice>p.price).slice(0,4)};Object.entries(map).forEach(([id,items])=>{const el=$("#"+id);if(el)el.innerHTML=items.length?items.map(card).join(""):"<p>No products in this selection.</p>"})}
function initShop(){const el=$("#shop-products");if(!el)return;const ps=getProducts(),params=new URLSearchParams(location.search),cat=$("#category-filter");categories.forEach(c=>cat.insertAdjacentHTML("beforeend",`<option>${c}</option>`));cat.value=params.get("category")||"";$("#sort").value=params.get("sort")||"featured";const render=()=>{let out=[...ps];const q=$("#search").value.trim().toLowerCase();if(q)out=out.filter(p=>`${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q));if(cat.value)out=out.filter(p=>p.category===cat.value);if($("#discount-filter").checked)out=out.filter(p=>p.oldPrice&&p.oldPrice>p.price);switch($("#sort").value){case"newest":out.sort((a,b)=>b.created.localeCompare(a.created));break;case"price-low":out.sort((a,b)=>a.price-b.price);break;case"price-high":out.sort((a,b)=>b.price-a.price);break}el.innerHTML=out.length?out.map(card).join(""):`<p>No matching products.</p>`;$("#results-count").textContent=`${out.length} result${out.length===1?"":"s"}`};["search","category-filter","sort","discount-filter"].forEach(id=>$("#"+id).addEventListener(id==="discount-filter"?"change":"input",render));$("#filter-reset").addEventListener("click",()=>{$("#search").value="";cat.value="";$("#sort").value="featured";$("#discount-filter").checked=false;render()});render()}
function initProduct(){const el=$("#product-detail");if(!el)return;const id=new URLSearchParams(location.search).get("id");const p=getProducts().find(x=>x.id===id)||getProducts()[0];if(!p){el.innerHTML="<p>Product not found.</p>";return}document.title=`${p.name} — GAZMETEK`;const wa=`https://wa.me/201556544411?text=${encodeURIComponent(`Hello GAZMETEK, I'm interested in ${p.name}. ${location.href}`)}`;const colorOptions=Array.isArray(p.colors)?`<div class="color-options" aria-label="Available colors">${p.colors.map((c,i)=>`<button type="button" data-image="${c.image}" data-link="${c.link||p.affiliate}" data-color="${c.name}" ${i===0?'class="active"':""}><span style="background:${c.name.toLowerCase()}"></span>${c.name}</button>`).join("")}</div>`:"";const sizeNote=(p.details||"").includes("Sizes: 41")?`<p class="size-note"><strong>Available sizes:</strong> 41 · 42 · 43 · 44 · 45</p>`:"";el.innerHTML=`<section class="product-detail-layout"><div class="gallery"><img id="main-product-image" src="${p.image}" alt="${p.name}">${colorOptions}${sizeNote}</div><div class="detail-copy"><p class="eyebrow">${p.category}</p><h1>${p.name}</h1><p>${p.brand||"GAZMETEK"}</p><div class="price">${money(p.price)}${p.oldPrice?`<span class="old-price">${money(p.oldPrice)}</span>`:""}</div><p>${p.description}</p><div class="detail-actions"><a class="button" id="buy-button" href="${p.affiliate}" target="_blank" rel="noopener noreferrer sponsored">Buy on Amazon ↗</a><a class="button" style="background:#25d366" href="${wa}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></div><div class="specs"><h3>Product details</h3><p>${(p.details||"").replace(/\n/g,"<br>")}</p><p><strong>Availability:</strong> ${p.available?"Check current availability on Amazon":"Unavailable"}</p><p>Amazon is the external seller. Prices and availability are subject to change.</p><p dir="rtl" lang="ar"><strong>إيضاح الشراء:</strong> GAZMETEK مجرد وسيط تسويقي، ولا يستلم الطلبات ولا المبالغ ولا ينفّذ الشحن أو الاستبدال أو الاسترجاع؛ تتم هذه العمليات عبر أمازون وفق شروطها.</p></div></div></section>`;$$(".color-options button").forEach(button=>button.addEventListener("click",()=>{$$(".color-options button").forEach(b=>b.classList.remove("active"));button.classList.add("active");$("#buy-button").href=button.dataset.link||p.affiliate;const image=$("#main-product-image");image.style.opacity="0";image.style.transform="scale(.97)";setTimeout(()=>{image.src=button.dataset.image;image.onload=()=>{image.style.opacity="1";image.style.transform="";};if(image.complete)image.onload()},120)}))}
function initNewsletter(){const f=$("#newsletter-form");if(!f)return;f.addEventListener("submit",e=>{e.preventDefault();const email=$("#newsletter-email").value;localStorage.setItem("gazmetek-newsletter",email);$("#newsletter-status").textContent="Thank you. Your preference has been saved on this device.";f.reset()})}
document.addEventListener("DOMContentLoaded",()=>{initMenu();initReveal();categoryGrid();initHome();initShop();initProduct();initNewsletter();initImageFallbacks()});

function initImageFallbacks(){
 $$("img").forEach(image=>{
  image.addEventListener("error",()=>{
   if(image.dataset.fallbackApplied)return;
   image.dataset.fallbackApplied="true";
   image.src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'%3E%3Crect width='800' height='800' fill='%23ece8df'/%3E%3Ctext x='400' y='390' text-anchor='middle' font-family='Arial' font-size='28' fill='%2377736d'%3EGAZMETEK%3C/text%3E%3Ctext x='400' y='430' text-anchor='middle' font-family='Arial' font-size='18' fill='%239c978f'%3EImage unavailable%3C/text%3E%3C/svg%3E";
  });
 });
}

/* Gentle pointer depth for the hero, with automatic reset on touch-sized screens. */
const hero=document.querySelector(".hero");
if(hero&&matchMedia("(pointer:fine)").matches){
 hero.addEventListener("pointermove",e=>{
  const r=hero.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5;
  const y=(e.clientY-r.top)/r.height-.5;
  hero.style.setProperty("--hero-x",`${x*8}px`);
  hero.style.setProperty("--hero-y",`${y*8}px`);
 });
 hero.addEventListener("pointerleave",()=>{
  hero.style.setProperty("--hero-x","0px");
  hero.style.setProperty("--hero-y","0px");
 });
}

const header=document.querySelector(".header");
const progress=document.querySelector(".scroll-progress span");
function updatePageChrome(){
 const y=window.scrollY;
 if(header)header.classList.toggle("is-scrolled",y>70);
 if(progress){
  const height=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=height>0?`${Math.min(100,y/height*100)}%`:"0%";
 }
}
addEventListener("scroll",updatePageChrome,{passive:true});
updatePageChrome();
