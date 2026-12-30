const search = document.getElementById("citySearch");
const cards = [...document.querySelectorAll(".city-card")];
const empty = document.getElementById("emptyState");
search.addEventListener("input", () => {
  const q = search.value.trim().toLocaleLowerCase("fa");
  let shown = 0;
  cards.forEach(card => {
    const match = card.dataset.city.toLocaleLowerCase("fa").includes(q);
    card.hidden = !match;
    if (match) shown++;
  });
  empty.hidden = shown !== 0;
});
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
menu.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
