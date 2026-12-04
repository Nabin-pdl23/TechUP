/* TechUP storefront — demo product data and client-side interactions */
const products = [
  {id:1,name:"iPhone 17",category:"Smartphones",description:"A powerful everyday upgrade.",price:149900,oldPrice:159900,rating:4.9,badge:"NEW ARRIVAL",image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=700&q=85",details:"A sleek smartphone experience with a vivid display, capable cameras and fast performance. Product specifications and price are illustrative demo data."},
  {id:2,name:"Samsung Galaxy S25 Ultra",category:"Smartphones",description:"Big ideas meet serious power.",price:184999,oldPrice:199999,rating:4.9,badge:"BEST SELLER",image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=700&q=85",details:"A premium Android flagship concept with a large display, versatile camera system and productivity-focused features. Illustrative demo listing."},
  {id:3,name:"MacBook Air",category:"Laptops",description:"Lightweight. Capable. Ready to go.",price:169900,oldPrice:179900,rating:4.8,badge:"POPULAR",image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85",details:"A slim laptop for work, study and creative projects. Exact configuration and availability should be confirmed with the retailer."},
  {id:4,name:"Sony WH-1000XM5",category:"Audio",description:"Find your focus. Hear every detail.",price:49999,oldPrice:57999,rating:4.8,badge:"-14%",image:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=85",details:"Over-ear wireless headphones designed for immersive listening and everyday comfort. Demo listing; verify model and warranty before purchase."},
  {id:5,name:"Apple Watch Series",category:"Wearables",description:"A little more insight, every day.",price:59900,oldPrice:64900,rating:4.7,badge:"NEW ARRIVAL",image:"https://images.unsplash.com/photo-1551816230-ef5deaed4a26?auto=format&fit=crop&w=700&q=85",details:"A smartwatch-style wearable for notifications, activity and everyday convenience. The specific generation is not fixed in this sample listing."},
  {id:6,name:"AirPods Pro",category:"Audio",description:"Your sound. Your space.",price:36999,oldPrice:41999,rating:4.8,badge:"BEST SELLER",image:"https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?auto=format&fit=crop&w=700&q=85",details:"Compact wireless earbuds for calls, music and daily listening. Demo listing; confirm exact generation and authenticity before ordering."},
  {id:7,name:"Pro Gaming Mouse",category:"Gaming",description:"Precision control for every move.",price:8999,oldPrice:10999,rating:4.6,badge:"-18%",image:"https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=700&q=85",details:"An ergonomic gaming mouse concept with responsive controls and a comfortable shape. Product image and specifications are illustrative."},
  {id:8,name:"Mechanical Keyboard",category:"Accessories",description:"A satisfying feel for every keystroke.",price:12999,oldPrice:14999,rating:4.7,badge:"POPULAR",image:"https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=700&q=85",details:"A mechanical keyboard concept for typing and gaming setups. Switch type, layout and backlighting may vary by actual model."},
  {id:9,name:"Studio Bluetooth Speaker",category:"Audio",description:"Room-filling sound, compact design.",price:15999,oldPrice:18999,rating:4.5,badge:"-16%",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",details:"A compact wireless speaker for desks and living spaces. Sample product details for the TechUP demo."},
  {id:10,name:"Smart Fitness Watch",category:"Wearables",description:"Keep your day in sync.",price:11999,oldPrice:13999,rating:4.4,badge:"NEW ARRIVAL",image:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=700&q=85",details:"A practical wearable concept for activity tracking and notifications. Sample product details."},
  {id:11,name:"Wireless Gaming Controller",category:"Gaming",description:"Comfortable control, better play.",price:7999,oldPrice:9499,rating:4.6,badge:"-15%",image:"https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=700&q=85",details:"A wireless controller concept for compatible gaming devices. Check device compatibility before purchase."},
  {id:12,name:"USB-C Multiport Hub",category:"Accessories",description:"More connections. Less clutter.",price:4999,oldPrice:5999,rating:4.5,badge:"VALUE PICK",image:"https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=700&q=85",details:"A compact connectivity accessory concept. Port selection and compatibility depend on the exact model."}
];

const currency = value => "Rs. " + Number(value).toLocaleString("en-IN");
const readStore = (key, fallback) => { try { const data = JSON.parse(localStorage.getItem(key)); return data ?? fallback; } catch { return fallback; } };
let cart = readStore("techup-cart", []);
let wishlist = readStore("techup-wishlist", []);
let activeCategory = "All";
let toastTimer;

const productGrid = document.getElementById("productGrid");
const emptyResults = document.getElementById("emptyResults");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const productModal = document.getElementById("productModal");

function saveState() {
  localStorage.setItem("techup-cart", JSON.stringify(cart));
  localStorage.setItem("techup-wishlist", JSON.stringify(wishlist));
}
function renderProducts() {
  const query = document.getElementById("productSearch").value.trim().toLowerCase();
  const sort = document.getElementById("sortSelect").value;
  let visible = products.filter(p => (activeCategory === "All" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)));
  if (sort === "low") visible.sort((a,b) => a.price-b.price);
  if (sort === "high") visible.sort((a,b) => b.price-a.price);
  if (sort === "rating") visible.sort((a,b) => b.rating-a.rating);
  productGrid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-image" data-details="${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=700&q=80'">
        <span class="product-badge ${p.badge.includes("%") ? "sale" : ""}">${p.badge}</span>
        <button class="wish-btn ${wishlist.includes(p.id) ? "is-wished" : ""}" data-wish="${p.id}" aria-label="${wishlist.includes(p.id) ? "Remove from" : "Add to"} wishlist"><i class="fa-${wishlist.includes(p.id) ? "solid" : "regular"} fa-heart"></i></button>
      </div>
      <div class="product-info"><span class="product-category">${p.category}</span><h3 data-details="${p.id}">${p.name}</h3><p class="product-desc">${p.description}</p>
        <div class="rating">★★★★★ <span>${p.rating.toFixed(1)}</span></div>
        <div class="product-price-row"><span class="product-price">${currency(p.price)}</span><span class="old-price">${currency(p.oldPrice)}</span></div>
        <button class="add-btn" data-add="${p.id}"><i class="fa-solid fa-plus"></i> Add to cart</button>
      </div>
    </article>`).join("");
  emptyResults.hidden = visible.length !== 0;
  productGrid.hidden = visible.length === 0;
}
function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".filter-chip").forEach(btn => btn.classList.toggle("active", btn.dataset.filter === category));
  renderProducts();
}
function showToast(message) {
  document.getElementById("toastText").textContent = message;
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function addToCart(id) {
  const found = cart.find(item => item.id === id);
  if (found) found.qty += 1; else cart.push({id, qty:1});
  saveState(); renderCart(); showToast(`${products.find(p=>p.id===id).name} added to your bag`);
}
function updateCartQty(id, change) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.qty += change;
  if (item.qty <= 0) cart = cart.filter(entry => entry.id !== id);
  saveState(); renderCart();
}
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveState(); renderCart(); showToast("Item removed from your bag");
}
function renderCart() {
  const count = cart.reduce((sum,item) => sum + item.qty, 0);
  const total = cart.reduce((sum,item) => sum + products.find(p=>p.id===item.id).price*item.qty, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = `(${count})`;
  document.getElementById("cartSubtotal").textContent = currency(total);
  if (!cart.length) {
    cartItems.innerHTML = `<div class="cart-empty"><i class="fa-solid fa-bag-shopping"></i><h3>Your bag is waiting</h3><p>Looks like you haven't added anything yet.</p><button class="btn btn-primary" id="continueShopping">Explore products</button></div>`;
    document.getElementById("cartFooter").style.display = "none";
  } else {
    document.getElementById("cartFooter").style.display = "block";
    cartItems.innerHTML = cart.map(item => {
      const p = products.find(product => product.id === item.id);
      return `<div class="cart-line"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><span class="line-price">${currency(p.price)}</span><div class="quantity-control"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${p.name}"><i class="fa-solid fa-trash"></i></button></div>`;
    }).join("");
  }
}
function openCart() {
  cartDrawer.classList.add("open"); overlay.classList.add("show");
  cartDrawer.setAttribute("aria-hidden","false"); document.body.classList.add("no-scroll");
}
function closeCart() {
  cartDrawer.classList.remove("open"); overlay.classList.remove("show");
  cartDrawer.setAttribute("aria-hidden","true"); document.body.classList.remove("no-scroll");
}
function toggleWishlist(id) {
  wishlist = wishlist.includes(id) ? wishlist.filter(item=>item!==id) : [...wishlist,id];
  saveState(); renderProducts();
  showToast(wishlist.includes(id) ? "Saved to your wishlist" : "Removed from wishlist");
}
function openProductModal(id) {
  const p = products.find(item=>item.id===id);
  if (!p) return;
  document.getElementById("modalContent").innerHTML = `<div class="modal-product"><img src="${p.image}" alt="${p.name}"><div><span class="product-category">${p.category}</span><h2 id="modalTitle">${p.name}</h2><div class="rating">★★★★★ <span>${p.rating.toFixed(1)} customer rating</span></div><p>${p.details}</p><span class="product-price">${currency(p.price)}</span><span class="old-price">${currency(p.oldPrice)}</span><button class="btn btn-primary" data-add="${p.id}"><i class="fa-solid fa-bag-shopping"></i> Add to cart</button></div></div>`;
  productModal.hidden = false; document.body.classList.add("no-scroll");
}
function closeProductModal() { productModal.hidden = true; document.body.classList.remove("no-scroll"); }

productGrid.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const wish = event.target.closest("[data-wish]");
  const details = event.target.closest("[data-details]");
  if (add) addToCart(Number(add.dataset.add));
  else if (wish) toggleWishlist(Number(wish.dataset.wish));
  else if (details) openProductModal(Number(details.dataset.details));
});
document.getElementById("modalContent").addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  if (add) { addToCart(Number(add.dataset.add)); closeProductModal(); }
});
cartItems.addEventListener("click", event => {
  const qty = event.target.closest("[data-qty]");
  const remove = event.target.closest("[data-remove]");
  if (qty) updateCartQty(Number(qty.dataset.qty), Number(qty.dataset.change));
  if (remove) removeFromCart(Number(remove.dataset.remove));
  if (event.target.closest("#continueShopping")) closeCart();
});
document.getElementById("filterRow").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (button) setCategory(button.dataset.filter);
});
document.querySelectorAll(".category-card").forEach(card => card.addEventListener("click", () => {
  setCategory(card.dataset.category); document.getElementById("shop").scrollIntoView({behavior:"smooth"});
}));
document.querySelectorAll("[data-footer-category]").forEach(link => link.addEventListener("click", () => setCategory(link.dataset.footerCategory)));
document.getElementById("productSearch").addEventListener("input", renderProducts);
document.getElementById("sortSelect").addEventListener("change", renderProducts);
document.getElementById("resetFilters").addEventListener("click", () => {
  document.getElementById("productSearch").value = ""; document.getElementById("sortSelect").value = "featured"; setCategory("All");
});
document.getElementById("cartOpen").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeProductModal));
document.getElementById("checkoutBtn").addEventListener("click", () => showToast("Demo only — connect a payment provider to accept orders."));
document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("shop").scrollIntoView({behavior:"smooth"});
  setTimeout(() => document.getElementById("productSearch").focus(), 450);
});
document.getElementById("menuToggle").addEventListener("click", () => {
  const nav = document.getElementById("navLinks");
  const open = nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(open));
  document.getElementById("menuToggle").innerHTML = `<i class="fa-solid fa-${open ? "xmark" : "bars"}"></i>`;
});
document.querySelectorAll("#navLinks a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded","false");
  document.getElementById("menuToggle").innerHTML = '<i class="fa-solid fa-bars"></i>';
}));
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("newsletterEmail");
  const message = document.getElementById("newsletterMessage");
  if (!input.checkValidity()) {
    message.textContent = "Please enter a valid email address."; message.style.color = "#ff9b9b"; input.focus(); return;
  }
  message.textContent = "Thanks for subscribing! This demo form is not connected to an email service.";
  message.style.color = "#9de6bd"; input.value = "";
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") { closeCart(); closeProductModal(); }
});
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts(); renderCart();
