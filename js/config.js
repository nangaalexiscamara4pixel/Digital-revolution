/* =====================================================================
   CONFIGURATION DU SITE — DIGITAL BUSINESS REVOLUTION 2027
   ---------------------------------------------------------------------
   👉 C'est LE SEUL fichier à modifier pour mettre à jour les informations
   pratiques, les liens et le formulaire.

   Règles :
   - Laisse une valeur vide ("") tant que l'information n'est pas prête :
     le bouton / lien correspondant sera automatiquement masqué ou affiché
     comme « bientôt disponible ». Aucun faux lien n'est affiché.
   - Ne mets jamais de date, de prix ou de modalité non confirmés.
   ===================================================================== */

window.SITE_CONFIG = {
  /* ---------- Identité du programme ---------- */
  programName: "DIGITAL BUSINESS REVOLUTION 2027",
  conceptName: "Triangle du succès en 2027",
  organizerName: "", // ex : "Nom de l'organisateur ou de l'entreprise"

  /* ---------- Informations pratiques (section Inscription) ---------- */
  event: {
    period: "Fin d'année 2026",
    date: "À CONFIRMER",          // ex : "Samedi 19 décembre 2026"
    schedule: "À CONFIRMER",      // ex : "10h00 – 17h00 (heure de Conakry, GMT)"
    format: "À CONFIRMER",        // ex : "En ligne (Zoom)" ou "Présentiel — Conakry"
    price: "À CONFIRMER",         // ex : "150 000 GNF"
    participation: "À CONFIRMER"  // ex : "Paiement par Orange Money avant le …"
  },

  /* ---------- Contact ---------- */
  // Numéro WhatsApp au format international, chiffres uniquement, SANS « + »
  // ni espaces. Exemple Guinée : "224620000000"
  // Numéro principal : utilisé par le bouton flottant et tous les boutons WhatsApp
  whatsappNumber: "224610324403",
  // Numéro secondaire (facultatif) : affiché en plus dans le footer et l'inscription
  whatsappNumber2: "40757256574",
  whatsappMessage:
    "Bonjour, je souhaite avoir des informations sur la masterclass DIGITAL BUSINESS REVOLUTION 2027.",
  email: "", // ex : "contact@mondomaine.com"

  /* ---------- Liens ---------- */
  yomiStoreUrl: "https://yomi-store.vercel.app/",
  appointmentUrl: "https://rendez-vous-coach-nac.vercel.app/", // prise de rendez-vous
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
    youtube: "",
    linkedin: "https://www.linkedin.com/in/nanga-alexis-camara-292045242"
  },

  /* ---------- Formateur ---------- */
  trainer: {
    name: "Nanga Alexis Camara",
    role: "Formateur & entrepreneur digital",
    photo: "assets/images/formateur.jpg",
    portfolio: "https://portfolio-nanga.vercel.app",
    linkedin: "https://www.linkedin.com/in/nanga-alexis-camara-292045242"
  },

  /* ---------- Formulaire d'inscription ---------- */
  // URL de l'application Web Google Apps Script (se termine par /exec).
  // Voir README.md, section « Connecter le formulaire ».
  formEndpoint: ""
};
