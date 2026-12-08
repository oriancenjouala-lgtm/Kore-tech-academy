if (window.location.hash) {
    window.addEventListener("load", () => {
        const cible = document.querySelector(window.location.hash);
        if (cible) { cible.scrollIntoView({ behavior: "smooth", block: "start" }); }
    });
}
const boutonMenu = document.querySelector(".menu-mobile");
const navigation = document.querySelector("nav");
if (boutonMenu && navigation) {
    boutonMenu.addEventListener("click", () => {
        navigation.classList.toggle("menu-ouvert");
        const menuOuvert = navigation.classList.contains("menu-ouvert");
        boutonMenu.setAttribute("aria-expanded", String(menuOuvert));
        boutonMenu.setAttribute("aria-label", menuOuvert ? "Fermer le menu" : "Ouvrir le menu");
    });
}
const atouts = document.querySelectorAll(".advantage-item");
if ("IntersectionObserver" in window) {
    const observateurAtouts = new IntersectionObserver((entrees, observateur) => {
        entrees.forEach((entree) => {
            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                observateur.unobserve(entree.target);
            }
        });
    }, { threshold: 0.18 });
    atouts.forEach((atout, index) => { atout.style.transitionDelay = `${index * 110}ms`; observateurAtouts.observe(atout); });
} else {
    atouts.forEach((atout) => atout.classList.add("visible"));
}
document.querySelectorAll(".formation-card").forEach((carte) => {
    carte.addEventListener("pointermove", (evenement) => {
        const position = carte.getBoundingClientRect();
        const x = evenement.clientX - position.left;
        const y = evenement.clientY - position.top;
        carte.style.setProperty("--mx", `${x}px`);
        carte.style.setProperty("--my", `${y}px`);
    });
});
const elementsAReveler = document.querySelectorAll(".formation-card, .apropos-entete, .histoire-card, .membre, .contact-info, .contact-message, .reservation, .formations-entete");
const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (mouvementReduit || !("IntersectionObserver" in window)) {
    elementsAReveler.forEach((element) => element.classList.add("reveal-visible"));
} else {
    elementsAReveler.forEach((element, index) => {
        element.classList.add("reveal");
        element.style.transitionDelay = `${(index % 4) * 90}ms`;
    });
    const observateurReveal = new IntersectionObserver((entrees, observateur) => {
        entrees.forEach((entree) => {
            if (entree.isIntersecting) {
                entree.target.classList.add("reveal-visible");
                observateur.unobserve(entree.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    elementsAReveler.forEach((element) => observateurReveal.observe(element));
}
const formulaire = document.getElementById("form-entretien");
if (formulaire) {
    const zoneMessage = document.getElementById("form-message");
    formulaire.addEventListener("submit", (evenement) => {
        evenement.preventDefault();
        formulaire.querySelectorAll(".champ").forEach((bloc) => bloc.classList.remove("erreur"));
        const nom = formulaire.elements.nom.value.trim();
        const email = formulaire.elements.email.value.trim();
        const telephone = formulaire.elements.telephone.value.trim();
        const domaine = formulaire.elements.domaine.value;
        const parcours = formulaire.querySelector('input[name="parcours"]:checked');
        const blocNom = formulaire.elements.nom.closest(".champ");
        const blocEmail = formulaire.elements.email.closest(".champ");
        const blocTelephone = formulaire.elements.telephone.closest(".champ");
        const blocDomaine = formulaire.elements.domaine.closest(".champ");
        let formulaireValide = true;
        if (nom.length < 2) { blocNom.classList.add("erreur"); formulaireValide = false; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { blocEmail.classList.add("erreur"); formulaireValide = false; }
        if (!/^6[0-9]{8}$/.test(telephone)) { blocTelephone.classList.add("erreur"); formulaireValide = false; }
        if (domaine === "") { blocDomaine.classList.add("erreur"); formulaireValide = false; }
        if (!parcours) { formulaireValide = false; }
        if (!formulaireValide) {
            zoneMessage.className = "form-message visible erreur";
            zoneMessage.textContent = "Certains champs sont incomplets ou incorrects. Vérifiez les champs signalés.";
            return;
        }
        zoneMessage.className = "form-message visible succes";
        zoneMessage.textContent = "Formulaire vérifié. La demande pourra être enregistrée lorsque le serveur FastAPI sera connecté.";
    });
}
const cartesFormations = document.querySelectorAll(".formation-card");
if ("IntersectionObserver" in window) {
    const observateurFormations = new IntersectionObserver((entrees, observateur) => {
        entrees.forEach((entree) => {
            if (entree.isIntersecting) {
                entree.target.classList.add("formation-visible");
                observateur.unobserve(entree.target);
            }
        });
    }, { threshold: 0.28 });
    cartesFormations.forEach((carte) => observateurFormations.observe(carte));
} else {
    cartesFormations.forEach((carte) => carte.classList.add("formation-visible"));
}
const navigationFinale = document.querySelector(".cta-nav");
if (navigationFinale && "IntersectionObserver" in window) {
    const observateurNavigation = new IntersectionObserver((entrees, observateur) => {
        entrees.forEach((entree) => {
            if (entree.isIntersecting) {
                entree.target.classList.add("cta-visible");
                observateur.unobserve(entree.target);
            }
        });
    }, { threshold: 0.35 });
    observateurNavigation.observe(navigationFinale);
}
