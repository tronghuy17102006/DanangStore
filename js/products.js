// Danang Store - Product Data & Management
// Products are stored in localStorage for admin control

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Áo sơ mi trắng cổ điển",
    sku: "DN-ASM-001",
    category: "ao-nu",
    categoryName: "Áo nữ",
    price: 349000,
    comparePrice: 429000,
    description: "Áo sơ mi trắng form rộng, chất liệu cotton mềm mại, dễ phối đồ. Phù hợp đi học, đi làm và dạo phố. Thiết kế tối giản theo phong cách Hàn Quốc.",
    material: "100% Cotton",
    care: "Giặt máy ở nhiệt độ thấp, không tẩy, phơi trong bóng râm",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop"
    ],
    colors: [
      { name: "Trắng", code: "#FFFFFF", stock: { S: 10, M: 15, L: 8, XL: 5 } },
      { name: "Be", code: "#E8DFD0", stock: { S: 6, M: 12, L: 7, XL: 3 } }
    ],
    sizes: ["S", "M", "L", "XL"],
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false
  },
  {
    id: 2,
    name: "Váy liền body màu be",
    sku: "DN-VAY-002",
    category: "vay-dam",
    categoryName: "Váy & Đầm",
    price: 459000,
    comparePrice: null,
    description: "Váy liền body ôm nhẹ, chất liệu thun co giãn tốt, tôn dáng. Màu be thanh lịch, dễ mặc từ công sở đến cà phê cuối tuần.",
    material: "Polyester pha Spandex",
    care: "Giặt tay hoặc giặt máy nhẹ, không vắt mạnh",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop"
    ],
    colors: [
      { name: "Be", code: "#E8DFD0", stock: { S: 8, M: 14, L: 10, XL: 4 } },
      { name: "Đen", code: "#1A1A1A", stock: { S: 12, M: 18, L: 9, XL: 6 } }
    ],
    sizes: ["S", "M", "L", "XL"],
    badge: "new",
    featured: true,
    bestseller: false,
    newArrival: true
  },
  {
    id: 3,
    name: "Quần jean ống rộng",
    sku: "DN-QUAN-003",
    category: "quan-nu",
    categoryName: "Quần nữ",
    price: 399000,
    comparePrice: 499000,
    description: "Quần jean ống rộng form baggy, chất denim mềm, không co rút. Kiểu dáng năng động, phù hợp sinh viên và dân văn phòng trẻ.",
    material: "Denim cotton",
    care: "Giặt ngược mặt trong, không dùng nước nóng",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop"
    ],
    colors: [
      { name: "Xanh nhạt", code: "#A8C5D4", stock: { S: 7, M: 11, L: 9, XL: 5 } },
      { name: "Xanh đậm", code: "#2C3E50", stock: { S: 9, M: 13, L: 8, XL: 4 } }
    ],
    sizes: ["S", "M", "L", "XL"],
    badge: "sale",
    featured: true,
    bestseller: true,
    newArrival: false
  },
  {
    id: 4,
    name: "Áo khoác blazer mỏng",
    sku: "DN-AK-004",
    category: "ao-khoac",
    categoryName: "Áo khoác",
    price: 589000,
    comparePrice: null,
    description: "Áo khoác blazer mỏng form suông, chất liệu linen pha, thoáng mát. Phối được với nhiều trang phục từ công sở đến dạo phố.",
    material: "Linen pha Polyester",
    care: "Giặt khô hoặc giặt tay nhẹ",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&h=800&fit=crop"
    ],
    colors: [
      { name: "Be", code: "#E8DFD0", stock: { S: 5, M: 10, L: 7, XL: 3 } },
      { name: "Nâu nhạt", code: "#C4A77D", stock: { S: 4, M: 8, L: 6, XL: 2 } }
    ],
    sizes: ["S", "M", "L", "XL"],
    badge: null,
    featured: true,
    bestseller: false,
    newArrival: true
  },
  {
    id: 5,
    name: "Áo thun basic cổ tròn",
    sku: "DN-AT-005",
    category: "ao-nu",
    categoryName: "Áo nữ",
    price: 189000,
    comparePrice: 249000,
    description: "Áo thun basic chất cotton 100%, form vừa phải, mềm mại. Màu sắc trung tính dễ phối, phù hợp mặc hàng ngày.",
    material: "100% Cotton",
    care: "Giặt máy bình thường, không tẩy",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6854f9cf50d5?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&h=800&fit=crop"
    ],
    colors: [
      { name: "Trắng", code: "#FFFFFF", stock: { S: 20, M: 25, L: 18, XL: 10 } },
      { name: "Đen", code: "#1A1A1A", stock: { S: 15, M: 22, L: 14, XL: 8 } },
      { name: "Be", code: "#E8DFD0", stock: { S: 12, M: 16, L: 10, XL: 6 } }
    ],
    sizes: ["S", "M", "L", "XL"],
    badge: "sale",
    featured: false,
    bestseller: true,
    newArrival: false
  },
  {
    id: 6,
    name: "Váy maxi hoa nhẹ",
    sku: "DN-VAY-006",
    category: "vay-dam",
    categoryName: "Váy & Đầm",
    price: 529000,
    comparePrice: null,
    description: "Váy maxi họa tiết hoa nhẹ nhàng, chất voan mềm bay. Form rộng thoải mái, lý tưởng cho những ngày cuối tuần hoặc đi chơi.",
    material: "Voan Polyester",
    care: "Giặt tay, không vắt mạnh, phơi khô tự nhiên",
    images: [
      "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop"
    ],
    colors: [
      { name: "Hoa be", code: "#E8DFD0", stock: { S: 6, M: 9, L: 5, XL: 3 } }
    ],
    sizes: ["S", "M", "L", "XL"],
    badge: "new",
    featured: true,
    bestseller: false,
    newArrival: true
  },
  {
    id: 7,
    name: "Túi xách da nhỏ",
    sku: "DN-PK-007",
    category: "phu-kien",
    categoryName: "Phụ kiện",
    price: 299000,
    comparePrice: 379000,
    description: "Túi xách da nhỏ gọn, thiết kế tối giản. Có thể đeo vai hoặc cầm tay. Phù hợp đi làm và dạo phố.",
    material: "Da PU cao cấp",
    care: "Lau bằng khăn ẩm, tránh tiếp xúc nước lâu",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop"
    ],
    colors: [
      { name: "Be", code: "#E8DFD0", stock: { "One Size": 15 } },
      { name: "Đen", code: "#1A1A1A", stock: { "One Size": 12 } },
      { name: "Nâu", code: "#8B6914", stock: { "One Size": 8 } }
    ],
    sizes: ["One Size"],
    badge: "sale",
    featured: false,
    bestseller: true,
    newArrival: false
  },
  {
    id: 8,
    name: "Áo len cổ lọ mỏng",
    sku: "DN-AO-008",
    category: "ao-nu",
    categoryName: "Áo nữ",
    price: 279000,
    comparePrice: null,
    description: "Áo len cổ lọ mỏng, chất liệu mềm mại, giữ ấm nhẹ. Dễ layer với áo khoác, phù hợp mùa se lạnh.",
    material: "Acrylic pha Wool",
    care: "Giặt tay nước lạnh, phơi ngang",
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1576566619010-bee763a3da02?w=600&h=800&fit=crop"
    ],
    colors: [
      { name: "Kem", code: "#F5F0E8", stock: { S: 8, M: 12, L: 7, XL: 4 } },
      { name: "Nâu nhạt", code: "#C4A77D", stock: { S: 6, M: 10, L: 5, XL: 3 } }
    ],
    sizes: ["S", "M", "L", "XL"],
    badge: null,
    featured: false,
    bestseller: false,
    newArrival: true
  }
];

// Initialize products from localStorage or default
function getProducts() {
  const stored = localStorage.getItem('danang_products');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return DEFAULT_PRODUCTS;
    }
  }
  localStorage.setItem('danang_products', JSON.stringify(DEFAULT_PRODUCTS));
  return DEFAULT_PRODUCTS;
}

function saveProducts(products) {
  localStorage.setItem('danang_products', JSON.stringify(products));
}

function getProductById(id) {
  return getProducts().find(p => p.id === parseInt(id));
}

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN').format(price) + '₫';
}

// Cart management
function getCart() {
  const cart = localStorage.getItem('danang_cart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('danang_cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, color, size, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return false;

  const cart = getCart();
  const existing = cart.find(item => 
    item.productId === productId && item.color === color && item.size === size
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      productId,
      name: product.name,
      price: product.price,
      image: product.images[0],
      color,
      size,
      quantity,
      sku: product.sku
    });
  }

  saveCart(cart);
  showToast('Đã thêm vào giỏ hàng!');
  return true;
}

function updateCartItem(index, quantity) {
  const cart = getCart();
  if (quantity <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity = quantity;
  }
  saveCart(cart);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'inline-flex' : 'none';
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// Promo codes
const PROMO_CODES = {
  'DANANG10': { type: 'percent', value: 10, minOrder: 0 },
  'GIAM50K': { type: 'fixed', value: 50000, minOrder: 500000 },
  'FREESHIP': { type: 'shipping', value: 0, minOrder: 699000 }
};

function applyPromo(code, subtotal) {
  const promo = PROMO_CODES[code.toUpperCase()];
  if (!promo) return { valid: false, message: 'Mã không hợp lệ' };
  if (subtotal < promo.minOrder) {
    return { valid: false, message: `Đơn hàng tối thiểu ${formatPrice(promo.minOrder)}` };
  }
  let discount = 0;
  if (promo.type === 'percent') discount = Math.round(subtotal * promo.value / 100);
  else if (promo.type === 'fixed') discount = promo.value;
  return { valid: true, discount, type: promo.type, message: 'Áp dụng thành công!' };
}
