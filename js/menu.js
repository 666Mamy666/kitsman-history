
const menu = document.querySelector("[data-menu]");
const openButton = document.querySelector("[data-menu-open]");
const closeButton = document.querySelector("[data-menu-close]");

function openMenu() {
    menu.classList.add("is-open");
    openButton.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
}

function closeMenu() {
    menu.classList.remove("is-open");
    openButton.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
}

openButton.addEventListener("click", openMenu);

closeButton.addEventListener("click", closeMenu);

menu.addEventListener("click", (event) => {
    if (event.target === menu) {
        closeMenu();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
        closeMenu();
    }
});

menu.querySelectorAll(".menu__link").forEach((link) => {
    link.addEventListener("click", closeMenu);
});
