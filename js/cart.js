const cartItemsBox = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartEmptyBox = document.getElementById("cart-empty");
const orderSummary = document.querySelector(".order-summary");
const subtotalEl = document.querySelector('[data-summary="subtotal"]');

function makeEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) {
    el.className = className;
  }
  if (text !== undefined) {
    el.textContent = text;
  }
  return el;
}

function changeQty(id, change) {
  const cart = getCart();
  const item = cart.find(function (p) {
    return p.id === id;
  });
  if (!item) {
    return;
  }
  item.qty = item.qty + change;
  if (item.qty < 1) {
    item.qty = 1;
  }
  saveCart(cart);
  renderCart();
}

function removeItem(id) {
  const cart = getCart().filter(function (p) {
    return p.id !== id;
  });
  saveCart(cart);
  renderCart();
}

function createCartRow(item) {
  const row = makeEl("div", "cart-item");

  const img = makeEl("img", "cart-item-image");
  img.src = item.image;
  img.alt = item.name;

  const info = makeEl("div", "cart-item-info");
  info.appendChild(makeEl("h3", "cart-item-name", item.name));
  info.appendChild(makeEl("p", "cart-item-price", formatPrice(item.price)));

  const qtyBox = makeEl("div", "qty-control");
  const minusBtn = makeEl("button", "qty-btn", "−");
  minusBtn.type = "button";
  minusBtn.setAttribute("aria-label", "کم کردن تعداد");
  const qtyValue = makeEl("span", "qty-value", formatNumber(item.qty));
  const plusBtn = makeEl("button", "qty-btn", "+");
  plusBtn.type = "button";
  plusBtn.setAttribute("aria-label", "زیاد کردن تعداد");

  minusBtn.addEventListener("click", function () {
    changeQty(item.id, -1);
  });
  plusBtn.addEventListener("click", function () {
    changeQty(item.id, 1);
  });

  qtyBox.appendChild(minusBtn);
  qtyBox.appendChild(qtyValue);
  qtyBox.appendChild(plusBtn);

  const rowTotal = makeEl("p", "cart-item-total", formatPrice(item.price * item.qty));

  const removeBtn = makeEl("button", "remove-btn", "حذف");
  removeBtn.type = "button";
  removeBtn.addEventListener("click", function () {
    removeItem(item.id);
  });

  row.appendChild(img);
  row.appendChild(info);
  row.appendChild(qtyBox);
  row.appendChild(rowTotal);
  row.appendChild(removeBtn);

  return row;
}

function renderCart() {
  const cart = getCart();
  cartItemsBox.textContent = "";

  if (cart.length === 0) {
    cartEmptyBox.classList.add("active");
    orderSummary.classList.add("hidden");
    cartTotalEl.textContent = formatPrice(0);
    return;
  }

  cartEmptyBox.classList.remove("active");
  orderSummary.classList.remove("hidden");

  cart.forEach(function (item) {
    cartItemsBox.appendChild(createCartRow(item));
  });

  const total = cart.reduce(function (sum, item) {
    return sum + item.price * item.qty;
  }, 0);

  if (subtotalEl) {
    subtotalEl.textContent = formatPrice(total);
  }
  cartTotalEl.textContent = formatPrice(total);
}

renderCart();