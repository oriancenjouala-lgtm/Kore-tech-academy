// Sélectionne le bouton du menu mobile
const menuMobile = document.querySelector(".menu-mobile");

// Sélectionne le menu de navigation
const nav = document.querySelector("nav");

// Écoute le clic sur le bouton ☰
menuMobile.addEventListener("click", function () {

    // Ajoute ou retire la classe "menu-ouvert"
    nav.classList.toggle("menu-ouvert");

});