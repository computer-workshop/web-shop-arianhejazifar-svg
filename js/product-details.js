const detailTitle = document.querySelector(".detail-info h1");
const detailPrice = document.querySelector(".detail-price");
const detailImage = document.querySelector(".product-detail img");
const detailAddButton = document.querySelector(".detail-info .add-to-cart");
const quantityInput = document.getElementById("quantity");

const categoryNames = {
  novel: "رمان",
  poetry: "شعر",
  history: "تاریخ",
  kids: "کودک"
};

function setDetail(name, value) {
  const elements = document.querySelectorAll('[data-detail="' + name + '"]');
  elements.forEach(function (el) {
    el.textContent = value;
  });
}

function showSelectedProduct() {
  const product = getSelectedProduct();
  if (!product) {
    return;
  }

  document.title = product.name + " | برگ";

  if (detailTitle) {
    detailTitle.textContent = product.name;
  }
  if (detailPrice) {
    detailPrice.textContent = formatPrice(product.price);
  }
  if (detailImage) {
    detailImage.src = product.image;
    detailImage.alt = product.name;
  }

  setDetail("name", product.name);
  setDetail("description", product.description);
  setDetail("category", categoryNames[product.category] || "");
}

if (detailAddButton) {
  detailAddButton.addEventListener("click", function () {
    const product = getSelectedProduct();
    if (!product) {
      return;
    }
    let qty = Number(quantityInput.value);
    if (!qty || qty < 1) {
      qty = 1;
    }
    addToCart(product, qty);
  });
}

showSelectedProduct();