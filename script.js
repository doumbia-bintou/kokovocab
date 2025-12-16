// --- 1. Base de Données du Vocabulaire (Identique à la version précédente) ---
const vocabulaireData = {
    animaux: [
        { fr: "ÉLÉPHANT", en: "ELEPHANT", ar: "فِيل", image: "images/elephant.png" },
        { fr: "LION", en: "LION", ar: "أَسَد", image: "images/lion.png" },
        { fr: "CHEVRE", en: "GOAT", ar: "مَاعِز", image: "images/goat.png" },
        { fr: "SINGE", en: "MONKEY", ar: "قِرْد", image: "images/monkey.png" },
        { fr: "CHIEN", en: "DOG", ar: "كَلْب", image: "images/dog.png" },
        { fr: "TORTUE", en: "TURTLE", ar: "سُلَحْفَاة", image: "images/turtle.png" }
    ],
    fruits: [
        { fr: "ANANAS", en: "PINEAPPLE", ar: "أَنَانَاس", image: "images/ananas.png" },
        { fr: "MANGUE", en: "MANGO", ar: "مَانْجُو", image: "images/mango.png" },
        { fr: "BANANE", en: "BANANA", ar: "مَوْز", image: "images/banana.png" },
        { fr: "ORANGE", en: "ORANGE", ar: "بُرْتُقَال", image: "images/orange.png" },
        { fr: "POMME", en: "APPLE", ar: "تُفَّاح", image: "images/apple.png" },
        { fr: "COCO", en: "COCONUT", ar: "جَوْز الهِنْد", image: "images/coconut.png" }
    ],
    legumes: [
        { fr: "IGNAME", en: "YAM", ar: "يَام", image: "images/igname.png" },
        { fr: "TOMATE", en: "TOMATO", ar: "طَمَاطِم", image: "images/tomato.png" },
        { fr: "OIGNON", en: "ONION", ar: "بَصَل", image: "images/onion.png" },
        { fr: "CAROTTE", en: "CARROT", ar: "جَزَر", image: "images/carrot.png" },
        { fr: "POIVRON", en: "PEPPER", ar: "فُلْفُل", image: "images/pepper.png" },
        { fr: "AUBERGINE", en: "EGGPLANT", ar: "بَاذِنْجَان", image: "images/eggplant.png" }
    ]
};

// --- 2. Variables d'État du Jeu ---
let elementsActuels = []; // Liste des éléments de la catégorie sélectionnée
let indexActuel = -1;      // Index de l'élément affiché

// --- 3. Références DOM ---
const bodyElement = document.getElementById('app-body');
const selectCategorie = document.getElementById('select-categorie');
const selectLangue = document.getElementById('select-langue');
const imageCible = document.getElementById('image-cible');
const nomElement = document.getElementById('nom-element');
const consigneDecouverte = document.getElementById('consigne-decouverte');

// --- 4. Fonctions Utilitaires ---

/** Lit le texte à haute voix (TTS). */
function prononcer(texte, langue) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(texte);
        
        let langCode = 'fr-FR';
        if (langue === 'en') {
            langCode = 'en-US';
        } else if (langue === 'ar') {
            langCode = 'ar-SA';
        }

        utterance.lang = langCode;
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    }
}

/** Récupère le nom de l'élément dans la langue sélectionnée. */
function getNom(element, langue) {
    switch(langue) {
        case 'en': return element.en;
        case 'ar': return element.ar;
        default: return element.fr;
    }
}

/** Mélange un tableau de manière aléatoire. */
function melangerTableau(tableau) {
    for (let i = tableau.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tableau[i], tableau[j]] = [tableau[j], tableau[i]];
    }
    return tableau;
}


// --- 5. Logique Principale du Jeu ---

/** Initialise le jeu au changement de catégorie ou de langue. */
function initialiserJeu() {
    const categorie = selectCategorie.value;
    const langue = selectLangue.value;
    
    // Gère la direction du texte pour l'arabe (RTL)
    bodyElement.dir = (langue === 'ar') ? 'rtl' : 'ltr';

    // 1. Récupère et mélange la liste des éléments de la catégorie
    elementsActuels = melangerTableau([...vocabulaireData[categorie]]);
    indexActuel = -1; // Réinitialise l'index
    
    // 2. Démarre le premier tour
    demarrerNouveauTour();
}

/** Affiche l'élément suivant dans la liste. */
function demarrerNouveauTour() {
    
    if (elementsActuels.length === 0) {
        nomElement.textContent = "Aucun élément dans cette catégorie.";
        return;
    }
    
    // 3. Passe à l'élément suivant (revient au début si on est à la fin)
    indexActuel = (indexActuel + 1) % elementsActuels.length;
    
    const element = elementsActuels[indexActuel];
    const langue = selectLangue.value;
    const nom = getNom(element, langue);

    // 4. Met à jour l'affichage
    imageCible.src = element.image;
    imageCible.alt = nom;
    nomElement.textContent = nom;
    
    // 5. Met à jour la consigne (pour le premier clic)
    consigneDecouverte.textContent = (langue === 'ar') ? 'اِنْقُرْ لِلْكَلِمَةِ التَّالِيَة.' : 
                                      (langue === 'en' ? 'Tap for the next word.' : 'Touche l\'écran pour découvrir le mot suivant.');

    // 6. Prononce le nom de l'élément
    prononcer(nom, langue);
}


// --- 6. Initialisation ---
document.addEventListener('DOMContentLoaded', () => {
    // Initialise le TTS et le jeu au chargement
    window.speechSynthesis.getVoices(); 
    initialiserJeu();
// --- 1. Base de Données du Vocabulaire (Identique à la version précédente) ---
const vocabulaireData = {
    animaux: [
        { fr: "ÉLÉPHANT", en: "ELEPHANT", ar: "فِيل", image: "images/elephant.png" },
        { fr: "LION", en: "LION", ar: "أَسَد", image: "images/lion.png" },
        { fr: "CHEVRE", en: "GOAT", ar: "مَاعِز", image: "images/goat.png" },
        { fr: "SINGE", en: "MONKEY", ar: "قِرْد", image: "images/monkey.png" },
        { fr: "CHIEN", en: "DOG", ar: "كَلْب", image: "images/dog.png" },
        { fr: "TORTUE", en: "TURTLE", ar: "سُلَحْفَاة", image: "images/turtle.png" }
    ],
    fruits: [
        { fr: "ANANAS", en: "PINEAPPLE", ar: "أَنَانَاس", image: "images/ananas.png" },
        { fr: "MANGUE", en: "MANGO", ar: "مَانْجُو", image: "images/mango.png" },
        { fr: "BANANE", en: "BANANA", ar: "مَوْز", image: "images/banana.png" },
        { fr: "ORANGE", en: "ORANGE", ar: "بُرْتُقَال", image: "images/orange.png" },
        { fr: "POMME", en: "APPLE", ar: "تُفَّاح", image: "images/apple.png" },
        { fr: "COCO", en: "COCONUT", ar: "جَوْز الهِنْد", image: "images/coconut.png" }
    ],
    legumes: [
        { fr: "IGNAME", en: "YAM", ar: "يَام", image: "images/igname.png" },
        { fr: "TOMATE", en: "TOMATO", ar: "طَمَاطِم", image: "images/tomato.png" },
        { fr: "OIGNON", en: "ONION", ar: "بَصَل", image: "images/onion.png" },
        { fr: "CAROTTE", en: "CARROT", ar: "جَزَر", image: "images/carrot.png" },
        { fr: "POIVRON", en: "PEPPER", ar: "فُلْفُل", image: "images/pepper.png" },
        { fr: "AUBERGINE", en: "EGGPLANT", ar: "بَاذِنْجَان", image: "images/eggplant.png" }
    ]
};

// --- 2. Variables d'État du Jeu ---
let elementsActuels = []; // Liste des éléments de la catégorie sélectionnée
let indexActuel = -1;      // Index de l'élément affiché

// --- 3. Références DOM ---
const bodyElement = document.getElementById('app-body');
const selectCategorie = document.getElementById('select-categorie');
const selectLangue = document.getElementById('select-langue');
const imageCible = document.getElementById('image-cible');
const nomElement = document.getElementById('nom-element');
const consigneDecouverte = document.getElementById('consigne-decouverte');

// --- 4. Fonctions Utilitaires ---

/** Lit le texte à haute voix (TTS). */
function prononcer(texte, langue) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(texte);
        
        let langCode = 'fr-FR';
        if (langue === 'en') {
            langCode = 'en-US';
        } else if (langue === 'ar') {
            langCode = 'ar-SA';
        }

        utterance.lang = langCode;
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    }
}

/** Récupère le nom de l'élément dans la langue sélectionnée. */
function getNom(element, langue) {
    switch(langue) {
        case 'en': return element.en;
        case 'ar': return element.ar;
        default: return element.fr;
    }
}

/** Mélange un tableau de manière aléatoire. */
function melangerTableau(tableau) {
    for (let i = tableau.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tableau[i], tableau[j]] = [tableau[j], tableau[i]];
    }
    return tableau;
}


// --- 5. Logique Principale du Jeu ---

/** Initialise le jeu au changement de catégorie ou de langue. */
function initialiserJeu() {
    const categorie = selectCategorie.value;
    const langue = selectLangue.value;
    
    // Gère la direction du texte pour l'arabe (RTL)
    bodyElement.dir = (langue === 'ar') ? 'rtl' : 'ltr';

    // 1. Récupère et mélange la liste des éléments de la catégorie
    elementsActuels = melangerTableau([...vocabulaireData[categorie]]);
    indexActuel = -1; // Réinitialise l'index
    
    // 2. Démarre le premier tour
    demarrerNouveauTour();
}

/** Affiche l'élément suivant dans la liste. */
function demarrerNouveauTour() {
    
    if (elementsActuels.length === 0) {
        nomElement.textContent = "Aucun élément dans cette catégorie.";
        return;
    }
    
    // 3. Passe à l'élément suivant (revient au début si on est à la fin)
    indexActuel = (indexActuel + 1) % elementsActuels.length;
    
    const element = elementsActuels[indexActuel];
    const langue = selectLangue.value;
    const nom = getNom(element, langue);

    // 4. Met à jour l'affichage
    imageCible.src = element.image;
    imageCible.alt = nom;
    nomElement.textContent = nom;
    
    // 5. Met à jour la consigne (pour le premier clic)
    consigneDecouverte.textContent = (langue === 'ar') ? 'اِنْقُرْ لِلْكَلِمَةِ التَّالِيَة.' : 
                                      (langue === 'en' ? 'Tap for the next word.' : 'Touche l\'écran pour découvrir le mot suivant.');

    // 6. Prononce le nom de l'élément
    prononcer(nom, langue);
}


// --- 6. Initialisation ---
document.addEventListener('DOMContentLoaded', () => {
    // Initialise le TTS et le jeu au chargement
    window.speechSynthesis.getVoices(); 
    initialiserJeu();
});