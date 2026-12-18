// Danang Store - Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initMobileMenu();
  initSearch();
  initPopups();
  
  // Page-specific init
  const page = document.body.dataset.page;
  if (page === 'home') initHome();
  if (page === 'shop') initShop();
  if (page === 'product') initProductDetail();
  if (page === 'cart') initCart();
});

function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }
}

function initSearch() {
  const form = document.querySelector('.search-box');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = form.querySelector('input').value.trim();
      if (q) window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
    });
  }
}

// ========== HOME ==========
function initHome() {
  renderProductGrid('#featured-products', getProducts().filter(p => p.featured).slice(0, 4));
  renderProductGrid('#bestsellers', getProducts().filter(p => p.bestseller).slice(0, 4));
  renderProductGrid('#new-arrivals', getProducts().filter(p => p.newArrival).slice(0, 4));
  renderProductGrid('#sale-products', getProducts().filter(p => p.badge === 'sale').slice(0, 4));
}

function renderProductGrid(selector, products) {
  const container = document.querySelector(selector);
  if (!container) return;
  
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-image">
        <a href="product.html?id=${p.id}">
          <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
        </a>
        ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge === 'sale' ? 'Giảm giá' : 'Mới'}</span>` : ''}
        <div class="product-actions">
          <button onclick="quickAdd(${p.id})" title="Thêm vào giỏ">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.categoryName}</div>
        <a href="product.html?id=${p.id}" class="product-name">${p.name}</a>
        <div class="product-price">
          <span class="price-current">${formatPrice(p.price)}</span>
          ${p.comparePrice ? `<span class="price-original">${formatPrice(p.comparePrice)}</span>` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

function quickAdd(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const color = product.colors[0].name;
  const size = product.sizes[0];
  addToCart(productId, color, size, 1);
}

// ========== SHOP ==========
function initShop() {
  const params = new URLSearchParams(window.location.search);
  let products = getProducts();
  
  // Filter by category
  const cat = params.get('category');
  if (cat) {
    products = products.filter(p => p.category === cat);
    const title = document.querySelector('.page-header h1');
    if (title) {
      const names = { 'ao-nu': 'Áo nữ', 'quan-nu': 'Quần nữ', 'vay-dam': 'Váy & Đầm', 'ao-khoac': 'Áo khoác', 'phu-kien': 'Phụ kiện' };
      title.textContent = names[cat] || 'Cửa hàng';
    }
  }
  
  // Search
  const search = params.get('search');
  if (search) {
    products = products.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  // Sort
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      renderShopProducts(sortProducts(products, sortSelect.value));
    });
  }
  
  // Filters
  setupFilters(products);
  renderShopProducts(products);
  
  // Result count
  const countEl = document.getElementById('product-count');
  if (countEl) countEl.textContent = products.length;
}

function sortProducts(products, sort) {
  const arr = [...products];
  switch (sort) {
    case 'price-asc': return arr.sort((a, b) => a.price - b.price);
    case 'price-desc': return arr.sort((a, b) => b.price - a.price);
    case 'newest': return arr.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
    case 'bestseller': return arr.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0));
    default: return arr;
  }
}

function setupFilters(allProducts) {
  // Category filters already via links
  // Price, color, size via checkboxes
  document.querySelectorAll('.filter-option input, .color-swatch').forEach(el => {
    el.addEventListener('change', () => applyFilters(allProducts));
    el.addEventListener('click', function() {
      if (this.classList.contains('color-swatch')) {
        this.classList.toggle('active');
        applyFilters(allProducts);
      }
    });
  });
}

function applyFilters(allProducts) {
  let products = [...allProducts];
  
  // Price filters
  const priceChecked = Array.from(document.querySelectorAll('input[name="price"]:checked')).map(i => i.value);
  if (priceChecked.length) {
    products = products.filter(p => {
      return priceChecked.some(range => {
        if (range === '0-300') return p.price < 300000;
        if (range === '300-500') return p.price >= 300000 && p.price < 500000;
        if (range === '500+') return p.price >= 500000;
        return true;
      });
    });
  }
  
  // Color filters
  const activeColors = Array.from(document.querySelectorAll('.color-swatch.active')).map(s => s.dataset.color);
  if (activeColors.length) {
    products = products.filter(p => p.colors.some(c => activeColors.includes(c.name)));
  }
  
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) products = sortProducts(products, sortSelect.value);
  
  renderShopProducts(products);
  const countEl = document.getElementById('product-count');
  if (countEl) countEl.textContent = products.length;
}

function renderShopProducts(products) {
  const container = document.getElementById('shop-products');
  if (!container) return;
  
  if (products.length === 0) {
    container.innerHTML = '<div class="empty-state"><h2>Không tìm thấy sản phẩm</h2><p>Hãy thử thay đổi bộ lọc hoặc tìm kiếm khác.</p></div>';
    return;
  }
  
  container.innerHTML = `<div class="product-grid">${products.map(p => `
    <div class="product-card">
      <div class="product-image">
        <a href="product.html?id=${p.id}">
          <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
        </a>
        ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge === 'sale' ? 'Giảm giá' : 'Mới'}</span>` : ''}
        <div class="product-actions">
          <button onclick="quickAdd(${p.id})" title="Thêm vào giỏ">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.categoryName}</div>
        <a href="product.html?id=${p.id}" class="product-name">${p.name}</a>
        <div class="product-price">
          <span class="price-current">${formatPrice(p.price)}</span>
          ${p.comparePrice ? `<span class="price-original">${formatPrice(p.comparePrice)}</span>` : ''}
        </div>
      </div>
    </div>
  `).join('')}</div>`;
}

// ========== PRODUCT DETAIL ==========
function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = getProductById(id);
  
  if (!product) {
    document.querySelector('.product-detail').innerHTML = '<div class="empty-state"><h2>Không tìm thấy sản phẩm</h2><a href="shop.html" class="btn btn-primary">Xem cửa hàng</a></div>';
    return;
  }
  
  // Update SEO
  document.title = `${product.name} | Danang Store`;
  
  // Render gallery
  const mainImg = document.getElementById('main-image');
  const thumbs = document.getElementById('gallery-thumbs');
  if (mainImg) mainImg.src = product.images[0];
  if (thumbs) {
    thumbs.innerHTML = product.images.map((img, i) => 
      `<img src="${img}" alt="${product.name}" class="${i === 0 ? 'active' : ''}" onclick="changeImage(this, '${img}')">`
    ).join('');
  }
  
  // Info
  document.getElementById('product-name').textContent = product.name;
  document.getElementById('product-sku').textContent = `Mã SP: ${product.sku}`;
  document.getElementById('product-price').innerHTML = `
    <span class="price-current">${formatPrice(product.price)}</span>
    ${product.comparePrice ? `<span class="price-original">${formatPrice(product.comparePrice)}</span>` : ''}
  `;
  document.getElementById('product-desc').textContent = product.description;
  document.getElementById('product-material').textContent = product.material;
  document.getElementById('product-care').textContent = product.care;
  
  // Colors
  const colorContainer = document.getElementById('color-options');
  if (colorContainer) {
    colorContainer.innerHTML = product.colors.map((c, i) => `
      <div class="color-swatch ${i === 0 ? 'active' : ''}" 
           style="background:${c.code}; ${c.code === '#FFFFFF' ? 'border:1px solid #ddd;' : ''}"
           data-color="${c.name}"
           title="${c.name}"
           onclick="selectColor(this, '${c.name}')"></div>
    `).join('');
  }
  
  // Sizes
  renderSizes(product, product.colors[0].name);
  
  // Related products
  const related = getProducts().filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  renderProductGrid('#related-products', related);
  
  // Add to cart button
  document.getElementById('add-to-cart')?.addEventListener('click', () => {
    const color = document.querySelector('#color-options .active')?.dataset.color || product.colors[0].name;
    const size = document.querySelector('.size-btn.active')?.textContent;
    if (!size) {
      showToast('Vui lòng chọn kích cỡ');
      return;
    }
    const qty = parseInt(document.getElementById('quantity').value) || 1;
    addToCart(product.id, color, size, qty);
  });
  
  document.getElementById('buy-now')?.addEventListener('click', () => {
    const color = document.querySelector('#color-options .active')?.dataset.color || product.colors[0].name;
    const size = document.querySelector('.size-btn.active')?.textContent;
    if (!size) {
      showToast('Vui lòng chọn kích cỡ');
      return;
    }
    const qty = parseInt(document.getElementById('quantity').value) || 1;
    addToCart(product.id, color, size, qty);
    window.location.href = 'cart.html';
  });
}

function changeImage(el, src) {
  document.getElementById('main-image').src = src;
  document.querySelectorAll('#gallery-thumbs img').forEach(img => img.classList.remove('active'));
  el.classList.add('active');
}

function selectColor(el, colorName) {
  document.querySelectorAll('#color-options .color-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  const product = getProductById(new URLSearchParams(window.location.search).get('id'));
  if (product) renderSizes(product, colorName);
}

function renderSizes(product, colorName) {
  const color = product.colors.find(c => c.name === colorName) || product.colors[0];
  const container = document.getElementById('size-options');
  if (!container) return;
  
  container.innerHTML = product.sizes.map(size => {
    const stock = color.stock[size] || 0;
    return `<button class="size-btn ${stock === 0 ? 'disabled' : ''}" 
                    ${stock === 0 ? 'disabled' : ''}
                    onclick="selectSize(this)">${size}</button>`;
  }).join('');
  
  // Auto select first available
  const first = container.querySelector('.size-btn:not(.disabled)');
  if (first) first.classList.add('active');
}

function selectSize(el) {
  if (el.classList.contains('disabled')) return;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function changeQty(delta) {
  const input = document.getElementById('quantity');
  let val = parseInt(input.value) || 1;
  val = Math.max(1, Math.min(10, val + delta));
  input.value = val;
}

// ========== CART ==========
function initCart() {
  renderCart();
  
  document.getElementById('apply-coupon')?.addEventListener('click', () => {
    const code = document.getElementById('coupon-code').value.trim();
    const subtotal = getCartTotal();
    const result = applyPromo(code, subtotal);
    const msgEl = document.getElementById('coupon-message');
    
    if (result.valid) {
      msgEl.textContent = result.message;
      msgEl.style.color = 'var(--success)';
      localStorage.setItem('danang_promo', JSON.stringify({ code, discount: result.discount, type: result.type }));
      renderCart();
    } else {
      msgEl.textContent = result.message;
      msgEl.style.color = '#c44';
    }
  });
  
  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    const cart = getCart();
    if (cart.length === 0) {
      showToast('Giỏ hàng trống!');
      return;
    }
    showToast('Cảm ơn bạn! Đơn hàng đang được xử lý (demo).');
    localStorage.removeItem('danang_cart');
    localStorage.removeItem('danang_promo');
    updateCartCount();
    setTimeout(() => window.location.href = 'index.html', 2000);
  });
}

function renderCart() {
  const cart = getCart();
  const container = document.getElementById('cart-items');
  const summary = document.getElementById('cart-summary');
  
  if (!container) return;
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>Giỏ hàng trống</h2>
        <p>Hãy khám phá các sản phẩm yêu thích của bạn.</p>
        <a href="shop.html" class="btn btn-primary">Mua sắm ngay</a>
      </div>`;
    if (summary) summary.style.display = 'none';
    return;
  }
  
  if (summary) summary.style.display = 'block';
  
  container.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>Màu: ${item.color} | Size: ${item.size}</p>
        <p>SKU: ${item.sku}</p>
        <div class="quantity-selector" style="margin-top:8px">
          <button onclick="updateQty(${i}, -1)">−</button>
          <input type="text" value="${item.quantity}" readonly>
          <button onclick="updateQty(${i}, 1)">+</button>
        </div>
        <button class="remove-item" onclick="removeItem(${i})">Xóa</button>
      </div>
      <div class="cart-item-price">
        <div class="price">${formatPrice(item.price * item.quantity)}</div>
      </div>
    </div>
  `).join('');
  
  // Summary
  const subtotal = getCartTotal();
  let discount = 0;
  let shipping = subtotal >= 699000 ? 0 : 30000;
  
  const promo = JSON.parse(localStorage.getItem('danang_promo') || 'null');
  if (promo) {
    discount = promo.discount || 0;
    if (promo.type === 'shipping') shipping = 0;
  }
  
  const total = subtotal - discount + shipping;
  
  document.getElementById('summary-subtotal').textContent = formatPrice(subtotal);
  document.getElementById('summary-shipping').textContent = shipping === 0 ? 'Miễn phí' : formatPrice(shipping);
  document.getElementById('summary-discount').textContent = discount > 0 ? `-${formatPrice(discount)}` : '0₫';
  document.getElementById('summary-total').textContent = formatPrice(total);
}

function updateQty(index, delta) {
  const cart = getCart();
  const newQty = cart[index].quantity + delta;
  updateCartItem(index, newQty);
  renderCart();
}

function removeItem(index) {
  removeFromCart(index);
  renderCart();
  showToast('Đã xóa sản phẩm');
}

// ========== POPUPS ==========
function initPopups() {
  // Welcome popup after 6 seconds
  if (!sessionStorage.getItem('welcome_shown') && !window.location.pathname.includes('admin')) {
    setTimeout(() => {
      showPopup('welcome');
      sessionStorage.setItem('welcome_shown', '1');
    }, 6000);
  }
  
  // Cart value popup
  const cartTotal = getCartTotal();
  if (cartTotal >= 500000 && !sessionStorage.getItem('cart_promo_shown')) {
    setTimeout(() => {
      showPopup('cart-promo');
      sessionStorage.setItem('cart_promo_shown', '1');
    }, 2000);
  }
}

function showPopup(type) {
  const overlay = document.getElementById('popup-overlay');
  const content = document.getElementById('popup-content');
  if (!overlay || !content) return;
  
  if (type === 'welcome') {
    content.innerHTML = `
      <button class="popup-close" onclick="closePopup()">&times;</button>
      <h3>Chào mừng đến Danang Store</h3>
      <p>Đăng ký email để nhận ngay mã giảm <strong>10%</strong> cho đơn hàng đầu tiên!</p>
      <input type="email" id="popup-email" placeholder="Email của bạn">
      <button class="btn btn-primary" onclick="claimWelcome()">Nhận ưu đãi ngay</button>
    `;
  } else if (type === 'cart-promo') {
    content.innerHTML = `
      <button class="popup-close" onclick="closePopup()">&times;</button>
      <h3>Ưu đãi đặc biệt!</h3>
      <p>Giỏ hàng của bạn đã đạt 500.000₫. Nhập mã <strong>GIAM50K</strong> để giảm ngay 50.000₫!</p>
      <button class="btn btn-primary" onclick="closePopup(); window.location.href='cart.html'">Áp dụng ngay</button>
    `;
  }
  
  overlay.classList.add('show');
}

function closePopup() {
  document.getElementById('popup-overlay')?.classList.remove('show');
}

function claimWelcome() {
  const email = document.getElementById('popup-email')?.value;
  if (email && email.includes('@')) {
    showToast('Mã DANANG10 đã được gửi đến email của bạn!');
    closePopup();
  } else {
    showToast('Vui lòng nhập email hợp lệ');
  }
}
