const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
});