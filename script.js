// Récupération de l'écran
const ecran = document.getElementById("ecran");

// Récupération de tous les boutons
const boutons = document.querySelectorAll("button");

// Variable pour savoir si un calcul vient d'être effectué
let calculTermine = false;


// Fonction pour ajouter un caractère à l'écran
function ajouterValeur(valeur) {

    if (ecran.value === "Erreur") {
        ecran.value = "";
    }

    if (calculTermine) {
        ecran.value = "";
        calculTermine = false;
    }

    if (valeur === ".") {

        const dernierNombre = ecran.value.split(/[+\-*/%]/).pop();

        if (dernierNombre.includes(".")) {
            return;
        }
    }

    ecran.value += valeur;
}


// Fonction pour effacer l'écran
function effacer() {
    ecran.value = "";
    calculTermine = false;
}


// Fonction pour supprimer le dernier caractère
function supprimerDernier() {
    ecran.value = ecran.value.slice(0, -1);
}


// Fonction pour effectuer le calcul
function calculer() {

    try {

        const expression = ecran.value;

        if (expression.trim() === "") {
            return;
        }

        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            throw new Error("Expression invalide");
        }

        const resultat = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(resultat)) {
            throw new Error("Calcul impossible");
        }

        ecran.value = resultat;
        calculTermine = true;

    } catch (erreur) {

        ecran.value = "Erreur";
        calculTermine = true;

    }
}


// Gestion des événements des boutons
boutons.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        const valeur = bouton.dataset.value;
        const action = bouton.dataset.action;

        if (action === "clear") {
            effacer();
        }

        else if (action === "delete") {
            supprimerDernier();
        }

        else if (action === "calculate") {
            calculer();
        }

        else {
            ajouterValeur(valeur);
        }

    });

});