
// ============================================
// SHA MART - Main JavaScript File
// ============================================

// Default products (pehli baar ke liye — baad mein admin se manage hoga)
const defaultProducts = [
  {
    id: 1,
    name: "Premium Wireless Earbuds",
    price: 2500, oldPrice: 3500,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
    description: "High quality sound, 24hr battery life",
    stock: 15, featured: true
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 5999, oldPrice: 7500,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
    description: "Heart rate, steps, notifications",
    stock: 8, featured: true
  },
  {
    id: 3,
    name: "Leather Wallet",
    price: 850, oldPrice: 1200,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=300&fit=crop",
    description: "Genuine leather, slim design",
    stock: 30, featured: false
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 3200, oldPrice: 4500,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
    description: "Comfortable & lightweight",
    stock: 20, featured: true
  },
  {
    id: 5,
    name: "Backpack Travel Bag",
    price: 1800, oldPrice: 2500,
    category: "Bags",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
    description: "Waterproof, multiple pockets",
    stock: 12, featured: false
  },
  {
    id: 6,
    name: "Sunglasses UV400",
    price: 650, oldPrice: 900,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop",
    description: "UV protection, stylish frame",
    stock: 25, featured: false
  }
];

// Products localStorage se load karo (admin se add kiye hue)
function getProducts() {
  const saved = localStorage.getItem('shamart_products');
  if (saved) return JSON.parse(saved);
  // Pehli baar: default products save karo
  localStorage.setItem('shamart_products', JSON.stringify(defaultProducts));
  return defaultProducts;
}

// ============================================
// CART SYSTEM
// ============================================
let cart = JSON.parse(localStorage.getItem('shamart_cart')) || [];

function saveCart() {
  localStorage.setItem('shamart_cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.qty, 0);
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

function addToCart(productId) {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  saveCart();
  showToast(`✅ ${product.name} cart mein add ho gaya!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

function updateQty(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.qty += change;
    if (item.qty <= 0) removeFromCart(productId);
    else { saveCart(); renderCart(); }
  }
}

// ============================================
// RENDER PRODUCTS
// ============================================
function renderProducts(filter = 'all') {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  const products = getProducts();
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

  grid.innerHTML = filtered.length ? filtered.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-badge">${p.stock < 10 ? '🔥 Low Stock' : 'In Stock'}</div>
      <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
      <div class="product-info">
        <span class="category-tag">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="desc">${p.description}</p>
        <div class="price-row">
          <span class="price">Rs. ${p.price.toLocaleString()}</span>
          <span class="old-price">Rs. ${p.oldPrice.toLocaleString()}</span>
          <span class="discount">${Math.round((1 - p.price/p.oldPrice)*100)}% OFF</span>
        </div>
        <div class="card-actions">
          <button class="btn-cart" onclick="addToCart(${p.id})">🛒 Cart</button>
          <button class="btn-buy" onclick="buyNow(${p.id})">Buy Now</button>
        </div>
      </div>
    </div>
  `).join('') : '<div class="no-results">Koi product nahi mila 😕</div>';
}

function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  const products = getProducts();
  const featured = products.filter(p => p.featured);
  grid.innerHTML = featured.map(p => `
    <div class="product-card" data-id="${p.id}">
      <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
      <div class="product-info">
        <span class="category-tag">${p.category}</span>
        <h3>${p.name}</h3>
        <div class="price-row">
          <span class="price">Rs. ${p.price.toLocaleString()}</span>
          <span class="old-price">Rs. ${p.oldPrice.toLocaleString()}</span>
        </div>
        <div class="card-actions">
          <button class="btn-cart" onclick="addToCart(${p.id})">🛒 Cart</button>
          <button class="btn-buy" onclick="buyNow(${p.id})">Buy Now</button>
        </div>
      </div>
    </div>
  `).join('');
}

function buyNow(productId) {
  addToCart(productId);
  window.location.href = 'order.html';
}

// ============================================
// RENDER CART
// ============================================
function renderCart() {
  const cartDiv = document.getElementById('cart-items');
  const summaryDiv = document.getElementById('order-summary');
  if (!cartDiv) return;

  if (cart.length === 0) {
    cartDiv.innerHTML = '<div class="empty-cart"><span>🛒</span><p>Cart khali hai!</p><a href="products.html" class="btn-buy">Products Dekho</a></div>';
    if (summaryDiv) summaryDiv.style.display = 'none';
    return;
  }
  if (summaryDiv) summaryDiv.style.display = 'block';

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = 200;
  const total = subtotal + delivery;

  cartDiv.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>Rs. ${item.price.toLocaleString()} x ${item.qty}</p>
      </div>
      <div class="cart-item-controls">
        <button onclick="updateQty(${item.id}, -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="updateQty(${item.id}, 1)">+</button>
        <button class="btn-remove" onclick="removeFromCart(${item.id})">🗑</button>
      </div>
      <div class="item-total">Rs. ${(item.price * item.qty).toLocaleString()}</div>
    </div>
  `).join('');

  document.getElementById('subtotal').textContent = `Rs. ${subtotal.toLocaleString()}`;
  document.getElementById('delivery-fee').textContent = `Rs. ${delivery}`;
  document.getElementById('total-amount').textContent = `Rs. ${total.toLocaleString()}`;
}

// ============================================
// ORDER SUBMIT
// ============================================
function placeOrder(e) {
  e.preventDefault();
  if (cart.length === 0) { showToast('❌ Cart khali hai!'); return; }

  const name = document.getElementById('cust-name').value;
  const phone = document.getElementById('cust-phone').value;
  const address = document.getElementById('cust-address').value;
  const city = document.getElementById('cust-city').value;
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const delivery = document.querySelector('input[name="delivery"]:checked').value;
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const order = {
    id: 'SM-' + Date.now(),
    date: new Date().toLocaleString('en-PK'),
    customer: { name, phone, address, city },
    items: [...cart],
    payment, delivery,
    subtotal, deliveryFee: 200,
    total: subtotal + 200,
    status: 'Pending'
  };

  const orders = JSON.parse(localStorage.getItem('shamart_orders')) || [];
  orders.push(order);
  localStorage.setItem('shamart_orders', JSON.stringify(orders));

  cart = [];
  saveCart();

  document.getElementById('order-form-section').style.display = 'none';
  document.getElementById('order-success').style.display = 'block';
  document.getElementById('order-id').textContent = order.id;
}

// ============================================
// REVIEWS
// ============================================
function loadReviews() {
  const container = document.getElementById('reviews-container');
  if (!container) return;
  const reviews = JSON.parse(localStorage.getItem('shamart_reviews')) || getDefaultReviews();
  container.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div class="reviewer-avatar">${r.name[0].toUpperCase()}</div>
        <div>
          <strong>${r.name}</strong>
          <div class="stars">${'⭐'.repeat(r.rating)}</div>
        </div>
        <span class="review-date">${r.date}</span>
      </div>
      <p class="review-text">${r.text}</p>
      ${r.product ? `<span class="review-product">📦 ${r.product}</span>` : ''}
    </div>
  `).join('');
}

function submitReview(e) {
  e.preventDefault();
  const name = document.getElementById('rev-name').value;
  const rating = parseInt(document.getElementById('rev-rating').value);
  const text = document.getElementById('rev-text').value;
  const product = document.getElementById('rev-product').value;
  const reviews = JSON.parse(localStorage.getItem('shamart_reviews')) || getDefaultReviews();
  reviews.unshift({ name, rating, text, product, date: new Date().toLocaleDateString('en-PK') });
  localStorage.setItem('shamart_reviews', JSON.stringify(reviews));
  showToast('✅ Review submit ho gaya! Shukriya!');
  document.getElementById('review-form').reset();
  loadReviews();
}

function getDefaultReviews() {
  return [
    { name: "Ahmed Ali", rating: 5, text: "Bohot badhiya service hai! Products original aaye aur delivery fast thi.", product: "Smart Watch Pro", date: "10/06/2025" },
    { name: "Sara Khan", rating: 4, text: "Earbuds ki quality zabardast hai. Overall satisfied hun.", product: "Premium Wireless Earbuds", date: "08/06/2025" },
    { name: "Usman Malik", rating: 5, text: "Sha Mart pe trust kiya aur sahi kiya! Dusri dafaa zaroor order karunga.", product: "Running Shoes", date: "05/06/2025" }
  ];
}

// ============================================
// FILTER & SEARCH
// ============================================
function filterByCategory(cat) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  renderProducts(cat);
}

function searchProducts() {
  const query = document.getElementById('search-input').value.toLowerCase();
  const products = getProducts();
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query)
  );
  grid.innerHTML = filtered.length ? filtered.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="product-info">
        <span class="category-tag">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="desc">${p.description}</p>
        <div class="price-row">
          <span class="price">Rs. ${p.price.toLocaleString()}</span>
          <span class="old-price">Rs. ${p.oldPrice.toLocaleString()}</span>
        </div>
        <div class="card-actions">
          <button class="btn-cart" onclick="addToCart(${p.id})">🛒 Cart</button>
          <button class="btn-buy" onclick="buyNow(${p.id})">Buy Now</button>
        </div>
      </div>
    </div>
  `).join('') : '<div class="no-results">Koi product nahi mila 😕</div>';
}

// ============================================
// TOAST
// ============================================
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = 'toast show';
  setTimeout(() => toast.className = 'toast', 3000);
}

// ============================================
// PAGE INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderFeatured();
  renderProducts();
  renderCart();
  loadReviews();

  const orderForm = document.getElementById('order-form');
  if (orderForm) orderForm.addEventListener('submit', placeOrder);

  const reviewForm = document.getElementById('review-form');
  if (reviewForm) reviewForm.addEventListener('submit', submitReview);

  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.addEventListener('input', searchProducts);
});
