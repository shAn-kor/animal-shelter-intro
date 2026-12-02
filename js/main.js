(() => {
  document.documentElement.classList.replace("no-js", "js");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  const desktop = window.matchMedia("(min-width:1100px)");
  function closeMenu() {
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "메뉴";
  }
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    nav.classList.toggle("is-open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "닫기" : "메뉴";
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menu.focus();
    }
  });
  desktop.addEventListener("change", closeMenu);
  const filters = document.querySelectorAll("[data-filter]");
  const animals = document.querySelectorAll("[data-species]");
  const status = document.querySelector("#filter-status");
  filters.forEach((button) =>
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      let count = 0;
      animals.forEach((animal) => {
        const visible =
          filter === "all" ||
          animal.dataset.species === filter ||
          (filter === "senior" && Number(animal.dataset.ageYears) >= 7);
        animal.hidden = !visible;
        if (visible) count += 1;
      });
      status.textContent = `${animals.length}마리 중 ${count}마리를 보여 줍니다.`;
    }),
  );
  document.querySelectorAll(".faq-item button").forEach((button) => {
    const answer = document.getElementById(button.getAttribute("aria-controls"));
    answer.hidden = true;
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      answer.hidden = !open;
      button.querySelector("span").textContent = open ? "−" : "+";
    });
  });
})();
