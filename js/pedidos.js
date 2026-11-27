'use strict';
const ORDERS_KEY='fakeGodsOrdersV1';
const CART_KEY='fakeGodsCartV10';
function updateCartCount(){let items=[];try{items=JSON.parse(localStorage.getItem(CART_KEY)||'[]')}catch{}const total=items.reduce((n,p)=>n+(p.quantity||1),0);document.querySelectorAll('.cart-count').forEach(e=>e.textContent=total)}

const money=v=>Number(v).toLocaleString('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0});
const PRODUCT_NAMES={1:'Gods Script Tee',2:'Renaissance Graphic Tee',3:'Street Collage Tee',4:'Minimal Gods Tee',5:'Knight Crest Tee',6:'Echoes Graphic Tee'};
const readOrders=()=>{try{return JSON.parse(localStorage.getItem(ORDERS_KEY)||'[]').map(o=>({...o,items:(o.items||[]).map(p=>({...p,name:PRODUCT_NAMES[p.productId]||p.name}))}))}catch{return []}};
const formatDate=value=>{const [y,m,d]=value.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('es-MX',{day:'2-digit',month:'long',year:'numeric'})};
function renderOrders(){
 const host=document.getElementById('ordersList'),orders=readOrders();
 if(!orders.length){host.innerHTML='<div class="orders-empty"><p class="eyebrow">AÚN NO HAY COMPRAS</p><h2>TU PRÓXIMO DROP<br>COMIENZA AQUÍ.</h2><a class="button button-dark" href="index.html#catalogo">EXPLORAR COLECCIÓN ↗</a></div>';return}
 host.innerHTML=orders.map(order=>`<article class="order-card"><div class="order-heading"><div><p class="eyebrow">PEDIDO ${order.id}</p><h3>COMPRA CONFIRMADA</h3></div><span>${formatDate(order.orderedAt)}</span></div><div class="order-items">${order.items.map(item=>`<div class="order-item"><img src="${item.image}" alt="${item.name} color ${item.color}"><div class="order-item-info"><strong>${item.name}</strong><span>Talla: ${item.size}</span><span>Color: ${item.color}</span><span>Precio: ${money(item.price)} · Cantidad: ${item.quantity||1}</span><span>Método de pago: ${item.payment}</span></div><strong class="order-item-price">${money(item.price*(item.quantity||1))}</strong></div>`).join('')}</div><div class="order-delivery"><div><small>FECHA ESTIMADA DE ENTREGA</small><strong>${formatDate(order.deliveryDate)}</strong></div><div><small>PAQUETERÍA</small><strong>${order.courier}</strong></div><div><small>TOTAL DEL PEDIDO</small><strong>${money(order.total)}</strong></div></div></article>`).join('');
}
updateCartCount();renderOrders();
