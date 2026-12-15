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
            entree.target.classList.toggle("visible", entree.isIntersecting);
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
const elementsDynamiques = document.querySelectorAll(".about-pillars article, .team-card, .formations-entete, .about-story-heading, .about-story-text");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observateurFormations = new IntersectionObserver((entrees) => {
        entrees.forEach((entree) => {
            entree.target.classList.toggle("scroll-visible", entree.isIntersecting);
        });
    }, { threshold: 0.22, rootMargin: "0px 0px -35px 0px" });
    elementsDynamiques.forEach((element) => observateurFormations.observe(element));
} else {
    elementsDynamiques.forEach((element) => element.classList.add("scroll-visible"));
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

document.querySelectorAll(".form-contact").forEach((formulaireContact) => {
    formulaireContact.addEventListener("submit", (evenement) => {
        evenement.preventDefault();
        const zoneMessage = formulaireContact.querySelector(".form-message");
        const nom = formulaireContact.elements.nom.value.trim();
        const email = formulaireContact.elements.email.value.trim();
        const objet = formulaireContact.elements.objet.value.trim();
        const message = formulaireContact.elements.message.value.trim();
        const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (nom.length < 2 || !emailValide || objet.length < 2 || message.length < 5) {
            zoneMessage.className = "form-message visible erreur";
            zoneMessage.textContent = "Veuillez vérifier votre nom, votre adresse e-mail, l’objet et votre message.";
            return;
        }
        zoneMessage.className = "form-message visible succes";
        zoneMessage.textContent = "Votre message est correctement rempli. L’envoi réel sera activé après la connexion du serveur.";
        formulaireContact.reset();
    });
});


const elementsSurveillesDefilement = new WeakSet();
let observateurDefilement = null;
function observerEffetsDefilement() {
    const cibles = document.querySelectorAll(".gallery-item, .admin-article-card, .formation-image-card");
    const classeVisible = element => element.classList.contains("gallery-item") ? "gallery-visible" : element.classList.contains("admin-article-card") ? "article-visible" : "formation-visible";
    if (!("IntersectionObserver" in window)) {
        cibles.forEach(element => element.classList.add(classeVisible(element)));
        return;
    }
    if (!observateurDefilement) {
        observateurDefilement = new IntersectionObserver(entrees => {
            entrees.forEach(entree => {
                entree.target.classList.toggle(classeVisible(entree.target), entree.isIntersecting);
            });
        }, { threshold: 0.55 });
    }
    cibles.forEach(element => {
        if (elementsSurveillesDefilement.has(element)) return;
        elementsSurveillesDefilement.add(element);
        observateurDefilement.observe(element);
    });
}

const lireDonnees = (cle) => {
    try { return JSON.parse(localStorage.getItem(cle) || "[]"); } catch { return []; }
};
const enregistrerDonnees = (cle, donnees) => {
    try {
        localStorage.setItem(cle, JSON.stringify(donnees));
        return true;
    } catch (erreur) {
        return false;
    }
};
const MESSAGE_STOCKAGE_PLEIN = "Enregistrement impossible : l’image est trop volumineuse pour le stockage du navigateur. Choisissez une image plus légère.";
const lireImage = (fichier) => new Promise((resolve, reject) => {
    const lecteur = new FileReader();
    lecteur.onload = () => resolve(lecteur.result);
    lecteur.onerror = reject;
    lecteur.readAsDataURL(fichier);
});
const echapperTexte = (valeur) => String(valeur).replace(/[&<>"']/g, caractere => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[caractere]));

function afficherGalerie() {
    const zone = document.getElementById("gallery-items");
    if (!zone) return;
    const images = lireDonnees("kore_gallery");
    if (!images.length) { zone.innerHTML = '<div class="gallery-empty"><span>✦</span><h2>La galerie se prépare.</h2><p>Les photos ajoutées par l’administrateur seront affichées ici.</p></div>'; return; }
    zone.innerHTML = images.map(item => `<figure class="gallery-item"><img src="${item.image}" alt="${echapperTexte(item.title)}"><figcaption>${echapperTexte(item.title)}</figcaption></figure>`).join("");
    observerEffetsDefilement();
    activerAnimationPagesBlogGalerie();
}
function afficherActualites() {
    const zoneBlog = document.getElementById("blog-items");
    const zoneAccueil = document.getElementById("home-articles");
    const articles = lireDonnees("kore_news").sort((a,b) => (b.date || "").localeCompare(a.date || ""));
    const carte = item => `<article class="admin-article-card"><img class="article-background" src="${item.image}" alt="Illustration de ${echapperTexte(item.title)}"><div class="article-content"><time>${echapperTexte(item.date || "")}</time><h3>${echapperTexte(item.title)}</h3><p>${echapperTexte(item.summary)}</p></div></article>`;
    if (zoneBlog) zoneBlog.innerHTML = articles.length ? `<div class="admin-content-grid">${articles.map(carte).join("")}</div>` : '<div class="blog-empty"><div class="blog-empty-mark">K</div><p class="section-label">NOS PUBLICATIONS</p><h2>Les articles seront bientôt disponibles.</h2><p>Les articles publiés par l’administrateur apparaîtront dans cet espace.</p></div>';
    if (zoneAccueil) zoneAccueil.innerHTML = articles.length ? articles.slice(0,3).map(carte).join("") : '<div class="article-empty"><span class="article-empty-icon">✦</span><div><h3>Nos prochaines publications arrivent bientôt.</h3><p>Les articles et actualités publiés par l’administrateur apparaîtront ici.</p></div><a href="blog.html">Visiter le blog →</a></div>';
    observerEffetsDefilement();
    activerAnimationPagesBlogGalerie();
}
function afficherListesAdmin() {
    const galerie = document.getElementById("admin-gallery-list");
    const actualites = document.getElementById("admin-news-list");
    if (galerie) galerie.innerHTML = lireDonnees("kore_gallery").map((item,index) => `<div class="admin-list-item"><span>${echapperTexte(item.title)}</span><button type="button" data-delete-gallery="${index}">Supprimer</button></div>`).join("") || "Aucune image ajoutée.";
    if (actualites) actualites.innerHTML = lireDonnees("kore_news").map((item,index) => `<div class="admin-list-item"><span>${echapperTexte(item.title)}</span><button type="button" data-delete-news="${index}">Supprimer</button></div>`).join("") || "Aucune actualité publiée.";
}

document.addEventListener("DOMContentLoaded", () => {
    afficherGalerie();
    if (!localStorage.getItem("kore_demo_seeded") && lireDonnees("kore_news").length === 0) {
        enregistrerDonnees("kore_news", [{
            title: "Apprendre par la pratique : l’approche Kore-Teck Academy",
            date: "2026-12-14",
            summary: "À Kore-Teck Academy, nous croyons que les compétences se construisent en expérimentant. Découvrez comment les exercices, les projets concrets et l’accompagnement aident chaque apprenant à progresser et à préparer son avenir professionnel.",
            image: "IMAGES/developpement-ia.jpg"
        }]);
        localStorage.setItem("kore_demo_seeded", "1");
    }
    afficherActualites();
    afficherListesAdmin();
    observerEffetsDefilement();
    activerAnimationPagesBlogGalerie();
    const formGalerie = document.getElementById("gallery-upload-form");
    if (formGalerie) formGalerie.addEventListener("submit", async evenement => {
        evenement.preventDefault();
        const fichier = formGalerie.elements.image.files[0];
        if (!fichier || !fichier.type.startsWith("image/")) return;
        const images = lireDonnees("kore_gallery");
        images.push({title:formGalerie.elements.title.value.trim(),image:await lireImage(fichier)});
        if (!enregistrerDonnees("kore_gallery",images)) {
            document.getElementById("gallery-status").textContent = MESSAGE_STOCKAGE_PLEIN;
            return;
        }
        formGalerie.reset();
        document.getElementById("gallery-status").textContent = "Image ajoutée à la galerie sur ce navigateur.";
        afficherGalerie();
        afficherListesAdmin();
    });
    const formActualite = document.getElementById("news-upload-form");
    if (formActualite) formActualite.addEventListener("submit", async evenement => {
        evenement.preventDefault();
        const fichier = formActualite.elements.image.files[0];
        if (!fichier || !fichier.type.startsWith("image/")) return;
        const articles = lireDonnees("kore_news");
        articles.push({title:formActualite.elements.title.value.trim(),date:formActualite.elements.date.value,summary:formActualite.elements.summary.value.trim(),image:await lireImage(fichier)});
        if (!enregistrerDonnees("kore_news",articles)) {
            document.getElementById("news-status").textContent = MESSAGE_STOCKAGE_PLEIN;
            return;
        }
        formActualite.reset();
        document.getElementById("news-status").textContent = "Actualité publiée sur ce navigateur.";
        afficherActualites();
        afficherListesAdmin();
    });
    document.addEventListener("click", evenement => {
        const galerieIndex = evenement.target.dataset.deleteGallery;
        const newsIndex = evenement.target.dataset.deleteNews;
        if (galerieIndex !== undefined) { const items=lireDonnees("kore_gallery"); items.splice(Number(galerieIndex),1); enregistrerDonnees("kore_gallery",items); afficherGalerie(); afficherListesAdmin(); }
        if (newsIndex !== undefined) { const items=lireDonnees("kore_news"); items.splice(Number(newsIndex),1); enregistrerDonnees("kore_news",items); afficherActualites(); afficherListesAdmin(); }
    });
});


document.querySelectorAll('a[href="A propos.html"]').forEach(lien => {
    lien.addEventListener("click", evenement => {
        if (evenement.ctrlKey || evenement.metaKey || evenement.shiftKey || evenement.button !== 0) return;
        evenement.preventDefault();
        document.body.classList.add("page-transition-out");
        window.setTimeout(() => { window.location.href = lien.href; }, 220);
    });
});


const elementsSurveillesPages = new WeakSet();
let observateurPages = null;
function activerAnimationPagesBlogGalerie() {
    const elements = document.querySelectorAll(
        ".page-intro-banner .section-label, .page-intro-banner h1, .page-intro-banner > p:last-child, " +
        ".blog-listing .blog-empty, .blog-listing .admin-article-card, " +
        ".gallery-section .gallery-item, .gallery-section .gallery-empty"
    );
    if (!elements.length) return;

    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        elements.forEach(element => element.classList.add("page-rise-visible"));
        return;
    }

    if (!observateurPages) {
        observateurPages = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                entry.target.classList.toggle("page-rise-visible", entry.isIntersecting);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -25px 0px" });
    }

    elements.forEach((element, index) => {
        if (elementsSurveillesPages.has(element)) return;
        elementsSurveillesPages.add(element);
        element.style.transitionDelay = `${Math.min(index % 5, 4) * 90}ms`;
        observateurPages.observe(element);
    });
}
