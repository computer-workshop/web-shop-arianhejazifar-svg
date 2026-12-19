function getProductFromCard(card) {
  const img = card.querySelector("img");
  return {
    id: Number(card.dataset.id),
    name: card.dataset.name,
    price: Number(card.dataset.price),
    image: img.getAttribute("src")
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
});