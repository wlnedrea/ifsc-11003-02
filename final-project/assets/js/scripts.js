const menu = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");

menu.addEventListener("click", function () {
    links.classList.toggle("is-open");

    const open = links.classList.contains("is-open");
    menu.setAttribute("aria-expanded", open);
});