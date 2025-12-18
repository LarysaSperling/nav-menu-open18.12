const navMenu = document.getElementById("navMenu");
const openButton = document.getElementById("openButton");
const closeButton = document.getElementById("closeButton");
const backdrop = document.getElementById("backdrop");

const closeAllAccordions = () => {
  document.querySelectorAll(".nav-menu__item--open").forEach((item) => {
    item.classList.remove("nav-menu__item--open");
  });
};

const openMenu = () => {
  navMenu.classList.add("nav-menu--open");
  backdrop.classList.add("backdrop--open");
};

const closeMenu = () => {
  navMenu.classList.remove("nav-menu--open");
  backdrop.classList.remove("backdrop--open");
  closeAllAccordions(); 
};

openButton.addEventListener("click", openMenu);
closeButton.addEventListener("click", closeMenu);
backdrop.addEventListener("click", closeMenu);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

document.querySelectorAll(".nav-menu__title").forEach((title) => {
  title.addEventListener("click", () => {
    const item = title.parentElement;

    document.querySelectorAll(".nav-menu__item").forEach((el) => {
      if (el !== item) el.classList.remove("nav-menu__item--open");
    });


    item.classList.toggle("nav-menu__item--open");
  });
});


document.querySelectorAll(".submenu-item").forEach((sub) => {
  sub.addEventListener("click", closeMenu);
});

