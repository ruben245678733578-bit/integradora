'use strict';
const PRODUCTS=[{"id":1,"name":"Gods Script Tee","price":499,"fit":"oversize","tag":"NUEVO","defaultColor":"Negro","colors":{"Negro":{"front":"img/productos/p1-negro-front.jfif","back":"img/productos/p1-negro-back.jfif"},"Blanco":{"front":"img/productos/p1-blanco-front.jfif","back":"img/productos/p1-blanco-back.jfif"},"Crema":{"front":"img/productos/p1-crema-front.jfif","back":"img/productos/p1-crema-back.jfif"}}},{"id":2,"name":"Renaissance Graphic Tee","price":599,"fit":"oversize","tag":"DROP 01","defaultColor":"Crema","colors":{"Crema":{"front":"img/productos/p2-crema-front.jfif","back":"img/productos/p2-crema-back.jfif"},"Negra":{"front":"img/productos/p2-negra-front.jfif","back":"img/productos/p2-negra-back.jfif"},"Blanca":{"front":"img/productos/p2-blanca-front.jfif","back":"img/productos/p2-blanca-back.jfif"}}},{"id":3,"name":"Street Collage Tee","price":549,"fit":"boxy","tag":"LIMITED","defaultColor":"Negra","colors":{"Negra":{"front":"img/productos/p3-negra-front.jfif","back":"img/productos/p3-negra-back.jfif"},"Blanca":{"front":"img/productos/p3-blanca-front.jfif","back":"img/productos/p3-blanca-back.jfif"}}},{"id":4,"name":"Minimal Gods Tee","price":599,"fit":"regular","tag":"GRAPHIC","defaultColor":"Crema","colors":{"Crema":{"front":"img/productos/p4-crema-front.jfif","back":"img/productos/p4-crema-back.jfif"},"Negra":{"front":"img/productos/p4-negra-front.jfif","back":"img/productos/p4-negra-back.jfif"}}},{"id":5,"name":"Knight Crest Tee","price":449,"fit":"regular","tag":"ESSENTIAL","defaultColor":"Azul","colors":{"Azul":{"front":"img/productos/p5-azul-front.jfif","back":"img/productos/p5-azul-back.jfif"},"Gris":{"front":"img/productos/p5-gris-front.jfif","back":"img/productos/p5-gris-back.jfif"},"Verde":{"front":"img/productos/p5-verde-front.jfif","back":"img/productos/p5-verde-back.jfif"}}},{"id":6,"name":"Echoes Graphic Tee","price":499,"fit":"boxy","tag":"NEW DROP","defaultColor":"Cafe","colors":{"Cafe":{"front":"img/productos/p6-cafe-front.jfif","back":"img/productos/p6-cafe-back.jfif"},"Gris":{"front":"img/productos/p6-gris-front.jfif","back":"img/productos/p6-gris-back.jfif"},"Vino":{"front":"img/productos/p6-vino-front.jfif","back":"img/productos/p6-vino-back.jfif"}}}];
const CART_KEY='fakeGodsCartV10';
const PRODUCT_NAMES={1:'Gods Script Tee',2:'Renaissance Graphic Tee',3:'Street Collage Tee',4:'Minimal Gods Tee',5:'Knight Crest Tee',6:'Echoes Graphic Tee'};
const ORDERS_KEY='fakeGodsOrdersV1';
const money=v=>Number(v).toLocaleString('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0});
const readCart=()=>{try{return JSON.parse(localStorage.getItem(CART_KEY)||'[]').map(p=>({...p,name:PRODUCT_NAMES[p.productId]||p.name}))}catch{return []}};
const writeCart=items=>localStorage.setItem(CART_KEY,JSON.stringify(items));
const readOrders=()=>{try{return JSON.parse(localStorage.getItem(ORDERS_KEY)||'[]').map(o=>({...o,items:(o.items||[]).map(p=>({...p,name:PRODUCT_NAMES[p.productId]||p.name}))}))}catch{return []}};
const writeOrders=orders=>localStorage.setItem(ORDERS_KEY,JSON.stringify(orders));
const toastEl=document.getElementById('toast');
function toast(message){if(!toastEl)return;toastEl.textContent=message;toastEl.style.display='block';setTimeout(()=>toastEl.style.display='none',2400)}
function updateCount(){const n=readCart().reduce((s,p)=>s+(p.quantity||1),0);document.querySelectorAll('.cart-count').forEach(e=>e.textContent=n)}
let activeFilter='all';
function renderProducts(){
 const grid=document.getElementById('productGrid');if(!grid)return;
 const q=document.getElementById('searchInput'),sort=document.getElementById('sortSelect');
 let a=PRODUCTS.filter(p=>(activeFilter==='all'||p.fit===activeFilter)&&p.name.toLowerCase().includes((q?.value||'').toLowerCase()));
 if(sort?.value==='low')a.sort((x,y)=>x.price-y.price);if(sort?.value==='high')a.sort((x,y)=>y.price-x.price);if(sort?.value==='name')a.sort((x,y)=>x.name.localeCompare(y.name));
 document.getElementById('productTotal').textContent=a.length+' PRODUCTOS';
 grid.innerHTML=a.map(p=>{const pair=p.colors[p.defaultColor];return `<article class="product-card"><a class="product-image product-photo" href="producto.html?id=${p.id}"><img class="front-img" src="${pair.front}" alt="${p.name}, vista frontal, color ${p.defaultColor}"><img class="back-img" src="${pair.back}" alt="${p.name}, vista trasera, color ${p.defaultColor}"><span class="product-tag">${p.tag}</span><span class="hover-hint">PASA EL CURSOR · VISTA TRASERA</span></a><div class="product-info"><a class="product-name" href="producto.html?id=${p.id}">${p.name}</a><span class="product-price">${money(p.price)}</span></div><div class="product-meta">${p.fit.toUpperCase()} FIT · ${p.defaultColor.toUpperCase()}</div><a class="add-btn detail-link" href="producto.html?id=${p.id}">VER PRENDA ↗</a></article>`}).join('');
}
function renderCart(){
 const host=document.getElementById('cartPageItems');if(!host)return;const a=readCart();
 host.innerHTML=a.length?a.map((p,i)=>`<article class="cart-page-row"><img src="${p.image}" alt="${p.name} color ${p.color}"><div class="cart-page-info"><b>${p.name}</b><small>Talla: ${p.size} · Color: ${p.color}</small><small>Método de pago: ${p.payment}</small><small>Cantidad: ${p.quantity||1}</small><strong>${money(p.price*(p.quantity||1))}</strong></div><div class="cart-row-actions"><button data-minus="${i}">−</button><button data-plus="${i}">+</button><button data-remove="${i}">ELIMINAR</button></div></article>`).join(''):'<p>Tu carrito está vacío. Explora la colección para agregar prendas.</p>';
 const total=document.getElementById('cartPageTotal');if(total)total.textContent=money(a.reduce((s,p)=>s+p.price*(p.quantity||1),0));
 host.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{const c=readCart();c.splice(+b.dataset.remove,1);writeCart(c);renderCart();updateCount()});
 host.querySelectorAll('[data-plus]').forEach(b=>b.onclick=()=>{const c=readCart();c[+b.dataset.plus].quantity=(c[+b.dataset.plus].quantity||1)+1;writeCart(c);renderCart();updateCount()});
 host.querySelectorAll('[data-minus]').forEach(b=>b.onclick=()=>{const c=readCart(),i=+b.dataset.minus;if((c[i].quantity||1)<=1)c.splice(i,1);else c[i].quantity--;writeCart(c);renderCart();updateCount()});
}
// Validación de conexión en dos pasos. Si el navegador no puede confirmar
// una respuesta real del servidor, la compra se bloquea por seguridad.
async function hasInternetConnection(){
 if(typeof navigator==='undefined' || navigator.onLine===false) return false;
 try{
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),5000);
  let response;
  try{
   response=await fetch('./manifest.json?__fg_ping='+Date.now(),{
    method:'GET',cache:'no-store',credentials:'same-origin',
    headers:{'Cache-Control':'no-cache'},signal:controller.signal
   });
  } finally { clearTimeout(timeout); }
  return response.ok && (response.status===200 || (response.status===204 && response.headers.get('X-Fake-Gods-Connectivity')==='online'));
 }catch(error){ return false; }
}
let purchaseInProgress=false;
async function finishPurchase(){
 if(purchaseInProgress)return;
 purchaseInProgress=true;
 const items=readCart();if(!items.length){purchaseInProgress=false;toast('Tu carrito está vacío.');return}
 const checkoutButton=document.getElementById('checkoutPageBtn');
 if(checkoutButton){checkoutButton.disabled=true;checkoutButton.textContent='VERIFICANDO CONEXIÓN…'}
 const connected=await hasInternetConnection();
 if(!connected || navigator.onLine===false){
  // No se modifica el carrito ni se crea ningún registro en pedidos.
  location.replace('sin-conexion.html');
  return;
 }
 const orderedAt=new Date();const delivery=new Date(orderedAt);delivery.setDate(delivery.getDate()+3);
 const isoLocal=d=>{const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`};
 const order={id:'FG-'+Date.now(),orderedAt:isoLocal(orderedAt),deliveryDate:isoLocal(delivery),courier:'Estafeta',items,total:items.reduce((s,p)=>s+p.price*(p.quantity||1),0)};
 const orders=readOrders();orders.unshift(order);writeOrders(orders);writeCart([]);location.href='compra-exitosa.html';
}
function init(){
 updateCount();renderProducts();renderCart();
 document.querySelectorAll('.filter-chip').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter-chip').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeFilter=b.dataset.filter;renderProducts()});
 const q=document.getElementById('searchInput'),s=document.getElementById('sortSelect');if(q)q.oninput=renderProducts;if(s)s.onchange=renderProducts;
 const cb=document.getElementById('cartBtn');if(cb)cb.onclick=()=>location.href='carrito.html';
 const empty=document.getElementById('emptyCart');if(empty)empty.onclick=()=>{writeCart([]);renderCart();updateCount()};
 const checkout=document.getElementById('checkoutPageBtn');if(checkout)checkout.onclick=finishPurchase;
 const mb=document.getElementById('menuBtn');if(mb)mb.onclick=()=>{const m=document.getElementById('mobileMenu');if(m)m.style.display=m.style.display==='flex'?'none':'flex'};
 document.querySelectorAll('#mobileMenu a').forEach(a=>a.onclick=()=>document.getElementById('mobileMenu').style.display='none');
 const sb=document.getElementById('searchBtn');if(sb)sb.onclick=()=>{document.getElementById('searchRow').scrollIntoView({behavior:'smooth'});q?.focus()};
 if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./SW-v17.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
