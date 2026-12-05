"use client";

import { useEffect, useRef } from "react";

type Locale = "fr" | "en";

const translations: Record<string, string> = {
  "Naya — Ton cycle, ton rythme": "Naya — Your cycle, your rhythm",
  "Ton cycle, ton rythme.": "Your cycle, your rhythm.",
  "Une application simple pour suivre ton cycle, comprendre ton rythme et garder tes données privées.": "A simple app to track your cycle, understand your rhythm, and keep your data private.",
  "Commencer gratuitement": "Start for free",
  "Confidentialité": "Privacy",
  "Simple": "Simple",
  "Pensé pour toi": "Made for you",
  "Naya fournit des estimations et ne remplace pas un avis médical ou une méthode contraceptive.": "Naya provides estimates and does not replace medical advice or contraception.",
  "Créer ton espace": "Create your space",
  "Ton mot de passe est stocké uniquement sous forme de hash sécurisé côté serveur.": "Your password is stored only as a secure hash on the server.",
  "Prénom": "First name",
  "Ton prénom": "Your first name",
  "Mot de passe": "Password",
  "8 caractères minimum": "8 characters minimum",
  "Date de début des dernières règles": "Start date of your last period",
  "Suivant": "Next",
  "Tu as déjà un compte ?": "Already have an account?",
  "Se connecter": "Log in",
  "Ton rythme habituel": "Your usual cycle",
  "Combien de jours dure ton cycle en général ?": "How many days does your cycle usually last?",
  "jours": "days",
  "Retour": "Back",
  "Que souhaites-tu faire ?": "What would you like to do?",
  "Tu pourras modifier ton choix plus tard.": "You can change your choice later.",
  "🌸 Suivre mon cycle": "🌸 Track my cycle",
  "Comprendre mon rythme et mes symptômes.": "Understand my rhythm and symptoms.",
  "🛡️ Éviter une grossesse": "🛡️ Avoid pregnancy",
  "Les estimations de Naya ne remplacent pas une contraception.": "Naya estimates do not replace contraception.",
  "👶 Essayer de concevoir": "👶 Try to conceive",
  "Suivre mon cycle dans un projet de conception.": "Track my cycle while trying to conceive.",
  "Créer mon espace": "Create my space",
  "Création...": "Creating...",
  "Naya fournit des estimations et ne remplace pas un avis médical.": "Naya provides estimates and does not replace medical advice.",
  "Retrouve ton espace Naya et tes données privées.": "Return to your Naya space and private data.",
  "Email": "Email",
  "Connexion...": "Logging in...",
  "Pas encore de compte?": "Don't have an account yet?",
  "Accueil": "Home",
  "Calendrier": "Calendar",
  "Journal": "Journal",
  "Insights": "Insights",

  "Mes tendances": "My trends",
  "Mon suivi du jour": "Today's tracking",
  "Enregistré": "Saved",
  "À compléter": "To complete",
  "Compléter mon journal": "Complete my journal",
  "Ajouter mon suivi du jour": "Add today's tracking",
  "Mon calendrier": "My calendar",
  "Voir mes repères et estimations": "See my cycle markers and estimates",
  "Comparer les cycles et symptômes": "Compare cycles and symptoms",
  "Gérer mes objectifs →": "Manage my goals →",
  "Ton objectif principal": "Your main goal",
  "Objectif principal": "Main goal",
  "Objectif secondaire": "Secondary goal",
  "Définir comme principal": "Set as main goal",
  "Rappels discrets": "Private reminders",
  "Un rappel quotidien pour penser à compléter ton journal.": "A daily reminder to complete your journal.",
  "Heure du rappel (heure locale de ton appareil)": "Reminder time (your device's local time)",
  "Le rappel fonctionne sur cet appareil lorsque Naya est ouverte ou active dans le navigateur. Il ne s’agit pas encore d’une notification push garantie lorsque le navigateur est fermé.": "The reminder works on this device while Naya is open or active in your browser. Guaranteed push notifications when the browser is closed are not available yet.",
  "Assistant d’orientation": "Guided health information",
  "Ouvrir l’assistant d’orientation →": "Open guided health information →",
  "REPÈRES SANTÉ": "HEALTH GUIDANCE",
  "Comment t'aider ?": "How can we help?",
  "Choisis un sujet pour lire des informations générales et les prochaines étapes possibles.": "Choose a topic to read general information and possible next steps.",
  "Mes règles sont en retard": "My period is late",
  "J'ai des douleurs importantes": "I have significant pain",
  "Je veux éviter une grossesse": "I want to avoid pregnancy",
  "Je veux comprendre l'ovulation": "I want to understand ovulation",
  "Je prépare une grossesse": "I am preparing for pregnancy",
  "Sources fiables": "Trusted sources",
  "Tu peux compléter les éléments que tu souhaites. Rien n'est obligatoire.": "You can complete any fields you want. Nothing is required.",
  "Symptômes et ressentis": "Symptoms and how you feel",
  "Énergie": "Energy",
  "Sommeil": "Sleep",
  "Pertes vaginales (facultatif)": "Vaginal discharge (optional)",
  "Notes personnelles": "Personal notes",
  "Enregistrer mon suivi": "Save my tracking",
  "Non notée": "Not recorded",
  "Non noté": "Not recorded",
  "Mon objectif principal": "My main goal",
  "Sélectionne plusieurs objectifs si besoin, puis définis celui qui doit guider l'accueil et les conseils.": "Select multiple goals if needed, then choose the one that guides your home page and tips.",
  "Autorise les notifications dans ton navigateur pour activer ce rappel.": "Allow notifications in your browser to enable this reminder.",
  "Les notifications ne sont pas prises en charge par ce navigateur.": "Notifications are not supported by this browser.",
  "Début de règles noté": "Period start recorded",
  "Durée estimée": "Estimated duration",
  "Tu es hors connexion. Les données privées ne sont pas conservées automatiquement sur cet appareil. Reconnecte-toi pour actualiser Naya et enregistrer tes changements.": "You are offline. Private data is not automatically stored on this device. Reconnect to refresh Naya and save your changes.",
  "Conseils": "Tips",
  "Mes objectifs": "My goals",
  "Mes objectifs Naya": "My Naya goals",
  "Tu peux en sélectionner plusieurs et les modifier à tout moment. Garde au moins un objectif actif.": "You can select more than one and change them at any time. Keep at least one goal active.",
  "Enregistrement de tes objectifs...": "Saving your goals...",
  "Garde au moins un objectif sélectionné.": "Keep at least one goal selected.",
  "Tu peux choisir un ou plusieurs objectifs, et les modifier plus tard dans ton profil.": "You can choose one or more goals and change them later in your profile.",
  "Objectifs enregistrés dans ton profil :": "Goals saved in your profile:",
  "Choisis un parcours pour afficher ses conseils. Tu peux modifier tes objectifs depuis ton profil.": "Choose a guide to see its advice. You can change your goals from your profile.",
  "Conseils & actus": "Tips & updates",
  "Conseils & actualités": "Tips & health updates",
  "Découvrir mes conseils →": "Explore my tips →",
  "TON ESPACE BIEN-ÊTRE": "YOUR WELLNESS SPACE",
  "Explorer les trois objectifs": "Explore all three goals",
  "Personnalisation...": "Personalizing...",
  "Mon cycle": "My cycle",
  "Prévention": "Prevention",
  "Conception": "Conception",
  "Ton objectif préféré": "Your selected goal",
  "Ton guide personnalisé": "Your personalized guide",
  "Des informations fiables et des conseils adaptés à ton projet de santé reproductive.": "Reliable information and advice tailored to your reproductive health goals.",
  "L’onglet ouvert par défaut correspond à l’objectif enregistré dans ton profil. Tu peux consulter les deux autres à tout moment.": "The tab shown by default matches the goal saved in your profile. You can explore the other two at any time.",
  "📰 Actualités santé": "📰 Health updates",
  "Sélection vérifiée": "Verified selection",
  "Sélection éditoriale mise à jour le 23 novembre 2026. Les liens ouvrent les publications des organismes cités ; ce n’est pas un fil d’actualité en direct.": "Editorial selection updated on November 23, 2026. Links open the cited organizations’ publications; this is not a live news feed.",
  "Lire la source": "Read source",
  "💡 Conseils pratiques": "💡 Practical advice",
  "✓ Ton petit plan d’action": "✓ Your action plan",
  "Quelques repères simples à garder en tête.": "A few simple reminders to keep in mind.",
  "Quand demander un avis médical ?": "When should you seek medical advice?",
  "N’attends pas que tes symptômes deviennent difficiles à supporter. Demande conseil à un professionnel de santé si tu remarques :": "Do not wait until symptoms become difficult to manage. Ask a health professional for advice if you notice:",
  "Le rôle de Naya": "Naya’s role",
  "À retenir": "Remember",
  "Les contenus de Naya sont éducatifs et s’appuient sur des sources de santé reconnues. Ils ne constituent ni un diagnostic, ni une prescription, ni une contraception. En cas d’urgence ou de doute important, contacte un service de santé.": "Naya’s content is educational and based on recognized health sources. It is not a diagnosis, prescription, or contraceptive method. In an emergency or if you have a serious concern, contact a health service.",
  "Profil": "Profile",
  "Chargement de ton cycle...": "Loading your cycle...",
  "Bonjour 👋": "Hello 👋",
  "Bienvenue sur Naya": "Welcome to Naya",
  "Configure ton cycle pour afficher les estimations adaptées à ton rythme.": "Set up your cycle to see estimates adapted to your rhythm.",
  "Configurer mon cycle": "Set up my cycle",
  "Aujourd'hui": "Today",
  "Jour du cycle": "Cycle day",
  "Cycle en cours": "Cycle in progress",
  "Période fertile estimée": "Estimated fertile window",
  "Prochaine période estimée": "Next estimated period",
  "Tes prochaines règles sont estimées le": "Your next period is estimated for",
  "+ Ajouter mes symptômes": "+ Add my symptoms",
  "Flux": "Flow",
  "Pas encore indiqué": "Not entered yet",
  "Léger": "Light",
  "Moyen": "Medium",
  "Abondant": "Heavy",
  "Humeur": "Mood",
  "Pas encore indiquée": "Not entered yet",
  "Calme": "Calm",
  "Heureuse": "Happy",
  "Triste": "Sad",
  "Irritable": "Irritable",
  "Anxieuse": "Anxious",
  "À savoir": "Good to know",
  "Les informations affichées par Naya sont des estimations basées sur les données que tu renseignes.": "The information shown by Naya is estimated from the data you enter.",
  "Chargement du calendrier...": "Loading calendar...",
  "Ton calendrier": "Your calendar",
  "Configure ton cycle pour afficher les dates estimées dans ton calendrier.": "Set up your cycle to see estimated dates in your calendar.",
  "Mois précédent": "Previous month",
  "Mois suivant": "Next month",
  "Règles estimées": "Estimated period",
  "Fertilité estimée": "Estimated fertility",
  "Ovulation estimée": "Estimated ovulation",
  "Prochaines règles estimées": "Next estimated period",
  "Cette date est une estimation basée sur les informations enregistrées dans Naya.": "This date is an estimate based on the information recorded in Naya.",
  "✏️ Modifier mes dates": "✏️ Edit my dates",
  "Comment te sens-tu ?": "How are you feeling?",
  "Ton suivi est enregistré de façon sécurisée.": "Your tracking data is stored securely.",
  "Douleurs": "Symptoms & pain",
  "Tête": "Head",
  "Ventre": "Abdomen",
  "Bas du dos": "Lower back",
  "Seins sensibles": "Tender breasts",
  "Note personnelle": "Personal note",
  "Écris quelque chose...": "Write something...",
  "Enregistrer": "Save",
  "Enregistrement...": "Saving...",
  "Ton suivi a bien été enregistré dans Naya. 🌸": "Your tracking has been saved in Naya. 🌸",
  "Une erreur est survenue.": "Something went wrong.",
  "Tes données": "Your data",
  "Des tendances simples pour mieux comprendre ton rythme.": "Simple trends to help you understand your rhythm.",
  "Cycle moyen": "Average cycle",
  "Règles moyennes": "Average period",
  "Durée de tes cycles enregistrés": "Length of your recorded cycles",
  "Pas encore assez de cycles enregistrés.": "Not enough recorded cycles yet.",
  "💡 Ce que montrent tes données": "💡 What your data shows",
  "Symptômes récurrents": "Recurring symptoms",
  "Aucun symptôme enregistré pour le moment.": "No symptoms recorded yet.",
  "Humeurs enregistrées": "Recorded moods",
  "Aucune humeur enregistrée pour le moment.": "No moods recorded yet.",
  "fois": "times",
  "enregistré": "recorded",
  "enregistrés": "recorded",
  "Mon espace": "My space",
  "Profil introuvable.": "Profile not found.",
  "Mode discret": "Discreet mode",
  "Exporter mes données": "Export my data",
  "Supprimer mon compte et mes données": "Delete my account and data",
  "Se déconnecter": "Log out",
  "Déconnexion...": "Logging out...",
  "Suppression...": "Deleting...",
  "Notre engagement": "Our commitment",
  "Tes informations personnelles restent associées à ton espace Naya.": "Your personal information remains associated with your Naya account.",
  "Tu peux demander leur export ou supprimer ton compte depuis cette page.": "You can export your data or delete your account from this page.",
  "Prévenir une grossesse": "Prevent pregnancy",
  "Projet de conception": "Trying to conceive",
  "Suivi du cycle": "Cycle tracking",
  "Ces observations sont basées sur les données renseignées dans Naya. Elles ne constituent pas un diagnostic médical.": "These observations are based on the data entered in Naya. They are not a medical diagnosis.",
};

const reverse = new Map<string, string>();
for (const [fr, en] of Object.entries(translations)) reverse.set(en, fr);

function localeFromStorage(): Locale {
  if (typeof window === "undefined") return "fr";
  try {
    return window.localStorage.getItem("naya-locale") === "en" ? "en" : "fr";
  } catch {
    return "fr";
  }
}

export default function LanguageRuntime() {
  const originals = useRef(new WeakMap<Text, string>());
  const translating = useRef(false);

  useEffect(() => {
    const initial = localeFromStorage();
    document.documentElement.lang = initial;

    const translateTree = (root: Node = document.body) => {
      if (translating.current) return;
      translating.current = true;

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      let node: Node | null;
      while ((node = walker.nextNode())) {
        nodes.push(node as Text);
      }

      for (const textNode of nodes) {
        const raw = originals.current.get(textNode) ?? textNode.nodeValue ?? "";
        if (!originals.current.has(textNode)) originals.current.set(textNode, raw);
        const trimmed = raw.trim();
        if (!trimmed || !/[A-Za-zÀ-ÿ]/.test(trimmed)) continue;

        let next = raw;
        if (localeRef.current === "en") {
          const exact = translations[trimmed];
          if (exact) {
            next = raw.replace(trimmed, exact);
          } else {
            for (const [fr, en] of Object.entries(translations)) {
              if (raw.includes(fr)) next = next.split(fr).join(en);
            }
          }
        } else {
          const exact = reverse.get(trimmed);
          if (exact) {
            next = raw.replace(trimmed, exact);
          } else {
            for (const [en, fr] of reverse.entries()) {
              if (raw.includes(en)) next = next.split(en).join(fr);
            }
          }
        }
        if (next !== textNode.nodeValue) textNode.nodeValue = next;
      }

      document.documentElement.lang = localeRef.current;
      document.title = localeRef.current === "en" ? (translations[document.title] ?? document.title) : (reverse.get(document.title) ?? document.title);
      translating.current = false;
    };

    const localeRef = { current: initial as Locale };

    const applyLocale = (next: Locale) => {
      localeRef.current = next;
      try {
        window.localStorage.setItem("naya-locale", next);
      } catch {
        // Language switching still works when browser storage is unavailable.
      }
      translateTree();
    };

    const observer = new MutationObserver(() => translateTree());
    observer.observe(document.body, { subtree: true, childList: true });

    translateTree();

    const switcher = document.createElement("div");
    switcher.className = "naya-language-switcher";
    switcher.setAttribute("role", "group");
    switcher.setAttribute("aria-label", "Choisir la langue / Choose language");
    switcher.innerHTML = `
      <button type="button" class="naya-language-option" data-locale="fr" aria-label="Français" title="Français">
        <svg viewBox="0 0 30 20" aria-hidden="true" focusable="false">
          <rect width="10" height="20" fill="#002654"/>
          <rect x="10" width="10" height="20" fill="#fff"/>
          <rect x="20" width="10" height="20" fill="#ED2939"/>
        </svg>
        <span class="naya-sr-only">Français</span>
      </button>
      <button type="button" class="naya-language-option" data-locale="en" aria-label="English" title="English">
        <svg viewBox="0 0 60 30" aria-hidden="true" focusable="false">
          <rect width="60" height="30" fill="#012169"/>
          <path d="M0 0L60 30M60 0L0 30" stroke="#fff" stroke-width="6"/>
          <path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" stroke-width="2.5"/>
          <path d="M30 0V30M0 15H60" stroke="#fff" stroke-width="10"/>
          <path d="M30 0V30M0 15H60" stroke="#C8102E" stroke-width="6"/>
        </svg>
        <span class="naya-sr-only">English</span>
      </button>`;

    const renderSwitcher = () => {
      switcher.querySelectorAll<HTMLButtonElement>("[data-locale]").forEach((option) => {
        const active = option.dataset.locale === localeRef.current;
        option.classList.toggle("is-active", active);
        option.setAttribute("aria-pressed", String(active));
      });
    };

    renderSwitcher();
    switcher.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const option = target.closest<HTMLButtonElement>("[data-locale]");
      const next = option?.dataset.locale;
      if (next !== "fr" && next !== "en") return;
      applyLocale(next);
      renderSwitcher();
    });
    document.body.appendChild(switcher);

    return () => {
      observer.disconnect();
      switcher.remove();
    };
  }, []);

  return null;
}
