const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".project-card");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.toggle("active", item === button));
  const choice = button.dataset.filter;
  cards.forEach(card => {
    const audiences = card.dataset.audience.split(" ");
    card.hidden = choice !== "all" && !audiences.includes(choice);
  });
}));
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
