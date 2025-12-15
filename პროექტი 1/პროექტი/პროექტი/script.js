const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

burger.addEventListener("click", () => {
    mobileMenu.classList.add("open");
});

closeMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
});
