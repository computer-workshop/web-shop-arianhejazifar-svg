const CART_KEY = "cart";
const ORDERS_KEY = "orders";

function readList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function getCart() {
  return readList(CART_KEY);
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function getOrders() {
  return readList(ORDERS_KEY);
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function getCartCount() {
  return getCart().reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
}

function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = getCartCount();
  }
}

updateCartCount();

function addToCart(product, qty) {
  const amount = qty || 1;
  const cart = getCart();

  const existing = cart.find(function (item) {
    return item.id === product.id;
  });

  if (existing) {
    existing.qty += amount;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: amount
    });
  }

  saveCart(cart);
}

function formatNumber(number) {
  return new Intl.NumberFormat("fa-IR").format(number);
}

function formatPrice(number) {
  return formatNumber(number) + " تومان";
}

const SELECTED_KEY = "selectedProduct";

function saveSelectedProduct(product) {
  localStorage.setItem(SELECTED_KEY, JSON.stringify(product));
}

function getSelectedProduct() {
  try {
    return JSON.parse(localStorage.getItem(SELECTED_KEY));
  } catch (error) {
    return null;
  }
}