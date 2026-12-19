const ordersList = document.getElementById("orders-list");
const ordersEmpty = document.getElementById("orders-empty");
const ordersTable = ordersList.parentElement;

function toPersianDigits(text) {
  const digits = "۰۱۲۳۴۵۶۷۸۹";
  return String(text).replace(/\d/g, function (d) {
    return digits[d];
  });
}

function makeCell(text) {
  const cell = document.createElement("td");
  cell.textContent = text;
  return cell;
}

function createOrderRow(order) {
  const row = document.createElement("tr");

  const code = "#" + toPersianDigits(String(order.id).slice(-6));

  const itemsText = order.items
    .map(function (item) {
      return item.name + " × " + formatNumber(item.qty);
    })
    .join("، ");

  row.appendChild(makeCell(code));
  row.appendChild(makeCell(toPersianDigits(order.date)));
  row.appendChild(makeCell(itemsText));
  row.appendChild(makeCell(formatPrice(order.total)));

  return row;
}

function renderOrders() {
  const orders = getOrders();
  ordersList.textContent = "";

  if (orders.length === 0) {
    ordersEmpty.classList.add("active");
    ordersTable.classList.add("hidden");
    return;
  }

  ordersEmpty.classList.remove("active");
  ordersTable.classList.remove("hidden");

  orders.sort(function (a, b) {
    return b.id - a.id;
  });

  orders.forEach(function (order) {
    ordersList.appendChild(createOrderRow(order));
  });
}

renderOrders();