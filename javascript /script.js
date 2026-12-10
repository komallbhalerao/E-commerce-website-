
document.addEventListener("DOMContentLoaded",()=>{
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
const read=(key,fallback=[])=>{try{return JSON.parse(localStorage.getItem(key))||fallback;}catch{return fallback;}};
const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
let cart=read("maisonCart");
let wishlist=read("maisonWishlist");
const getProduct=id=>products.find(p=>p.id===Number(id));
const firstPath=location.pathname.split("/").filter(Boolean)[0]||"";
const repoBase=firstPath==="E-commerce-website"?"/E-commerce-website/":"/";
const pageUrl=file=>repoBase+file;
const productUrl=id=>pageUrl("pages/product.html")+"?id="+encodeURIComponent(id);
const menu=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(menu&&nav)menu.addEventListener("click",()=>nav.classList.toggle("open"));
const updateHeader=()=>{
document.querySelectorAll("[data-cart-count]").forEach(el=>el.textContent=cart.reduce((s,p)=>s+(p.quantity||1),0));
document.querySelectorAll("[data-wish-count]").forEach(el=>el.textContent=wishlist.length);
};
const productCard=p=>`
<article class="product-card">
<div class="product-image-wrap">
<a href="${productUrl(p.id)}" class="product-open"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy"></a>
<button class="wish-btn ${wishlist.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="Toggle wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button>
</div>
<div class="product-info">
<p class="product-category">${p.category}</p>
<h3><a href="${productUrl(p.id)}">${p.name}</a></h3>
<p class="price">${money(p.price)}</p>
<button class="add-btn" data-add="${p.id}">ADD TO BAG</button>
</div>
</article>`;
const addToCart=id=>{
const p=getProduct(id);
if(!p)return;
const existing=cart.find(x=>x.id===p.id);
if(existing)existing.quantity=(existing.quantity||1)+1;
else cart.push({...p,quantity:1});
write("maisonCart",cart);
updateHeader();
};
const toggleWish=id=>{
id=Number(id);
wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];
write("maisonWishlist",wishlist);
updateHeader();
};
document.addEventListener("click",e=>{
const add=e.target.closest("[data-add]");
if(add){
addToCart(add.dataset.add);
const old=add.textContent;
add.textContent="ADDED ✓";
add.disabled=true;
setTimeout(()=>{add.textContent=old;add.disabled=false;},900);
}
const wish=e.target.closest("[data-wish]");
if(wish){
toggleWish(wish.dataset.wish);
const active=wishlist.includes(Number(wish.dataset.wish));
wish.classList.toggle("active",active);
wish.textContent=active?"♥":"♡";
}
const qty=e.target.closest("[data-qty]");
if(qty){
const id=Number(qty.dataset.id),delta=Number(qty.dataset.qty);
const item=cart.find(x=>x.id===id);
if(item){
item.quantity+=delta;
if(item.quantity<1)cart=cart.filter(x=>x.id!==id);
write("maisonCart",cart);
renderCart();
}
}
const remove=e.target.closest("[data-remove]");
if(remove){
cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));
write("maisonCart",cart);
renderCart();
}
});
const featured=document.getElementById("featured-products-list");
if(featured)featured.innerHTML=products.slice(0,8).map(productCard).join("");
const shopGrid=document.getElementById("shop-products");
if(shopGrid){
const search=document.getElementById("shop-search");
const sort=document.getElementById("shop-sort");
const count=document.getElementById("results-count");
const filters=[...document.querySelectorAll("[data-category]")];
let category=new URLSearchParams(location.search).get("category")||"All";
let term="";
filters.forEach(b=>b.classList.toggle("active",b.dataset.category===category));
const renderShop=()=>{
let list=products.filter(p=>(category==="All"||p.category===category)&&(p.name.toLowerCase().includes(term)||p.category.toLowerCase().includes(term)));
if(sort.value==="low-high")list.sort((a,b)=>a.price-b.price);
if(sort.value==="high-low")list.sort((a,b)=>b.price-a.price);
if(sort.value==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
count.textContent=`Showing ${list.length} of ${products.length} products`;
shopGrid.innerHTML=list.length?list.map(productCard).join(""):'<div class="empty-state"><h2>No products found</h2><p>Try another search or category.</p></div>';
};
filters.forEach(b=>b.addEventListener("click",()=>{
category=b.dataset.category;
filters.forEach(x=>x.classList.toggle("active",x===b));
renderShop();
}));
search.addEventListener("input",()=>{
term=search.value.trim().toLowerCase();
renderShop();
});
sort.addEventListener("change",renderShop);
renderShop();
}
const wishGrid=document.getElementById("wishlist-products");
if(wishGrid){
const list=products.filter(p=>wishlist.includes(p.id));
wishGrid.innerHTML=list.length?list.map(productCard).join(""):`<div class="empty-state"><h2>Your wishlist is waiting</h2><p>Save pieces you love and find them here.</p><a class="btn" href="${pageUrl("pages/shop.html")}">EXPLORE THE COLLECTION</a></div>`;
}
const cartRoot=document.getElementById("cart-content");
function renderCart(){
if(!cartRoot)return;
cart=read("maisonCart");
if(!cart.length){
cartRoot.innerHTML=`<div class="empty-state"><h2>Your bag is currently empty</h2><p>Discover something you love.</p><a class="btn" href="${pageUrl("pages/shop.html")}">CONTINUE SHOPPING</a></div>`;
updateHeader();
return;
}
const subtotal=cart.reduce((s,p)=>s+p.price*p.quantity,0);
cartRoot.innerHTML=`
<div class="cart-layout">
<div class="cart-list">${cart.map(p=>`
<article class="cart-item">
<img src="${p.image}" alt="${p.name}">
<div><p class="product-category">${p.category}</p><h3>${p.name}</h3><p>${money(p.price)}</p>
<div class="quantity"><button data-qty="-1" data-id="${p.id}" aria-label="Decrease quantity">−</button><span>${p.quantity}</span><button data-qty="1" data-id="${p.id}" aria-label="Increase quantity">+</button></div>
</div>
<div class="item-side"><p class="line-price">${money(p.price*p.quantity)}</p><button class="remove-btn" data-remove="${p.id}">Remove</button></div>
</article>`).join("")}</div>
<aside class="summary"><h2>Order Summary</h2>
<div class="summary-row"><span>Subtotal</span><span>${money(subtotal)}</span></div>
<div class="summary-row"><span>Shipping</span><span>${subtotal>=2499?"Complimentary":money(99)}</span></div>
<div class="summary-row summary-total"><span>Total</span><span>${money(subtotal+(subtotal>=2499?0:99))}</span></div>
<button class="btn" id="checkout-toggle">PROCEED TO CHECKOUT</button>
<p class="note">Demo checkout only. No payment will be collected.</p>
</aside>
</div>
<form id="checkout-form" class="form-grid" style="display:none;margin-top:35px">
<label>Full name<input class="form-control" name="name" required></label>
<label>Email address<input class="form-control" name="email" type="email" required></label>
<label class="full">Delivery address<textarea class="form-control" name="address" required></textarea></label>
<label>City<input class="form-control" name="city" required></label>
<label>PIN code<input class="form-control" name="pin" inputmode="numeric" pattern="[0-9]{6}" required></label>
<button class="btn" type="submit">PLACE DEMO ORDER</button>
<p class="success-message full" id="order-success"></p>
</form>`;
document.getElementById("checkout-toggle")?.addEventListener("click",()=>{
const f=document.getElementById("checkout-form");
f.style.display="grid";
f.scrollIntoView({behavior:"smooth",block:"start"});
});
document.getElementById("checkout-form")?.addEventListener("submit",e=>{
e.preventDefault();
cart=[];
write("maisonCart",cart);
updateHeader();
const msg=document.getElementById("order-success");
msg.style.display="block";
msg.textContent="Your demo order has been placed. This is a frontend demonstration; no payment or real order was processed.";
document.getElementById("checkout-form").reset();
setTimeout(renderCart,4500);
});
updateHeader();
}
renderCart();
const detail=document.getElementById("product-detail");
if(detail){
const id=new URLSearchParams(location.search).get("id");
const p=getProduct(id);
if(!p)detail.innerHTML=`<div class="empty-state"><h2>Product not found</h2><a class="btn" href="${pageUrl("pages/shop.html")}">BACK TO SHOP</a></div>`;
else detail.innerHTML=`
<img src="${p.image}" alt="${p.name}">
<div class="product-detail-copy">
<p class="product-category">${p.category}</p><h1>${p.name}</h1>
<div class="price">${money(p.price)}</div>
<p>A considered everyday piece selected for its timeless look and versatile style. Pair it with your wardrobe favourites for an effortless finish.</p>
<button class="btn" data-add="${p.id}">ADD TO BAG</button>
<button class="btn" data-wish="${p.id}" style="margin-left:8px;background:transparent;color:var(--espresso)">♡ SAVE</button>
<br><a class="back-link" href="${pageUrl("pages/shop.html")}">← Back to all products</a>
</div>`;
}
const contact=document.getElementById("contact-form");
if(contact)contact.addEventListener("submit",e=>{
e.preventDefault();
const msg=document.getElementById("contact-success");
msg.textContent="Thank you. Your message has been recorded for this demo.";
msg.style.display="block";
contact.reset();
});
updateHeader();
});
