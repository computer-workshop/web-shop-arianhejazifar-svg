const searchInput = document.getElementById("search");
const searchCards = document.querySelectorAll(".product-card");
const notFoundMessage = document.createElement("p");

notFoundMessage.className = "search-empty hidden";
notFoundMessage.textContent = "کتابی با این نام پیدا نشد.";

function normalizeText(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک");
}

function filterProducts() {
  const query = normalizeText(searchInput.value);
  let visibleCount = 0;

  searchCards.forEach(function (card) {
    const name = normalizeText(card.dataset.name);
    const matches = name.includes(query);

    card.classList.toggle("hidden", !matches);

    if (matches) {
      visibleCount = visibleCount + 1;
    }
  });

  notFoundMessage.classList.toggle("hidden", visibleCount > 0);
}

if (searchInput && searchCards.length > 0) {
  const grid = searchCards[0].parentElement;
  grid.parentElement.insertBefore(notFoundMessage, grid.nextSibling);

  searchInput.addEventListener("input", filterProducts);

  const searchForm = searchInput.form;
  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  }
}