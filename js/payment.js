const paymentForm = document.getElementById("payment-form");
const paymentMessage = document.createElement("p");

paymentMessage.className = "form-message";
paymentMessage.setAttribute("role", "alert");
paymentForm.insertBefore(paymentMessage, paymentForm.firstChild);

function getTodayJalali() {
  return new Date().toLocaleDateString("fa-IR-u-nu-latn", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
}

paymentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const cart = getCart();

  if (cart.length === 0) {
    paymentMessage.textContent = "سبد خرید شما خالی است. ابتدا کتابی به سبد اضافه کنید.";
    return;
  }

  const total = cart.reduce(function (sum, item) {
    return sum + item.price * item.qty;
  }, 0);

  const items = cart.map(function (item) {
    return { name: item.name, qty: item.qty };
  });

  const orders = getOrders();
  orders.push({
    id: Date.now(),
    date: getTodayJalali(),
    items: items,
    total: total
  });
  saveOrders(orders);

  saveCart([]);
  window.location.href = "success.html";
});