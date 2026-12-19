function getProductFromCard(card) {
  const img = card.querySelector("img");
  const desc = card.querySelector(".card-desc");
  return {
    id: Number(card.dataset.id),
    name: card.dataset.name,
    price: Number(card.dataset.price),
    category: card.dataset.category,
    image: img.getAttribute("src"),
    description: desc ? desc.textContent : ""
  };
}

const productCards = document.querySelectorAll(".product-card");

productCards.forEach(function (card) {
  const addButton = card.querySelector(".add-to-cart");
  if (addButton) {
    addButton.addEventListener("click", function () {
      addToCart(getProductFromCard(card));
    });
  }

  const links = card.querySelectorAll("a");
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      saveSelectedProduct(getProductFromCard(card));
    });
  });
});