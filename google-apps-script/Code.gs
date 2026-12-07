/**
 * =====================================================================
 * DIGITAL BUSINESS REVOLUTION 2027 — Réception des inscriptions
 * Google Apps Script + Google Sheets (100 % gratuit)
 * ---------------------------------------------------------------------
 * INSTALLATION (détaillée dans README.md) :
 * 1. Crée une feuille Google Sheets vide (ex. : « Inscriptions DBR 2027 »).
 * 2. Menu Extensions > Apps Script. Remplace tout le code par ce fichier.
 * 3. (Optionnel) Renseigne NOTIFY_EMAIL pour recevoir un e-mail à chaque inscription.
 * 4. Déployer > Nouveau déploiement > Type « Application Web »
 *      - Exécuter en tant que : Moi
 *      - Qui a accès : Tout le monde
 * 5. Autorise l'accès, copie l'URL qui se termine par /exec
 *    et colle-la dans js/config.js → formEndpoint.
 * =====================================================================
 */

var SHEET_NAME = "Inscriptions";
var NOTIFY_EMAIL = ""; // ex : "organisateur@gmail.com" — laisser vide pour désactiver
var MIN_FILL_MS = 3000;           // un humain met plus de 3 s à remplir le formulaire
var DUPLICATE_WINDOW_SEC = 600;   // bloque la même personne pendant 10 min
var GLOBAL_LIMIT_PER_MIN = 30;    // limite de sécurité globale

var HEADERS = [
  "Date d'inscription", "Nom complet", "WhatsApp", "E-mail", "Pays de résidence",
  "Situation actuelle", "Thématique préférée", "Objectif 2027", "Consentement", "Page source"
];

var LIMITS = { fullName: 100, whatsapp: 25, email: 120, country: 60, situation: 60, interest: 60, goal: 600, source: 200 };

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};

    // --- Anti-spam ---
    if (p.website) return json_({ ok: true }); // champ piège rempli : robot, on ignore sans enregistrer
    if (Number(p.elapsedMs || 0) < MIN_FILL_MS) return json_({ ok: false, error: "too_fast" });

    var cache = CacheService.getScriptCache();
    var minuteKey = "rate_" + Math.floor(Date.now() / 60000);
    var count = Number(cache.get(minuteKey) || 0);
    if (count >= GLOBAL_LIMIT_PER_MIN) return json_({ ok: false, error: "rate_limited" });

    // --- Nettoyage et validation ---
    var d = {};
    Object.keys(LIMITS).forEach(function (k) { d[k] = sanitize_(p[k], LIMITS[k]); });

    if (d.fullName.length < 3) return json_({ ok: false, error: "fullName" });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return json_({ ok: false, error: "email" });
    var digits = d.whatsapp.replace(/[^\d]/g, "");
    if (digits.length < 8 || digits.length > 16) return json_({ ok: false, error: "whatsapp" });
    if (!d.country || !d.situation || !d.interest || d.goal.length < 5) return json_({ ok: false, error: "missing" });
    if (p.consent !== "oui") return json_({ ok: false, error: "consent" });

    var dupKey = "dup_" + digits + "_" + d.email.toLowerCase();
    if (cache.get(dupKey)) return json_({ ok: true, duplicate: true }); // déjà reçu récemment

    // --- Enregistrement ---
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = getSheet_();
      sheet.appendRow([
        new Date(), d.fullName, d.whatsapp, d.email, d.country,
        d.situation, d.interest, d.goal, "Oui", d.source
      ]);
    } finally {
      lock.releaseLock();
    }

    cache.put(dupKey, "1", DUPLICATE_WINDOW_SEC);
    cache.put(minuteKey, String(count + 1), 120);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: "Nouvelle inscription — DBR 2027 : " + d.fullName,
        body:
          "Nom : " + d.fullName + "\nWhatsApp : " + d.whatsapp + "\nE-mail : " + d.email +
          "\nPays : " + d.country + "\nSituation : " + d.situation + "\nThématique : " + d.interest +
          "\nObjectif 2027 : " + d.goal
      });
    }

    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: "server_error" });
  }
}

/** Permet de vérifier dans le navigateur que le déploiement fonctionne. */
function doGet() {
  return json_({ ok: true, message: "Endpoint d'inscription DBR 2027 opérationnel." });
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#ede9fe");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Coupe la longueur et neutralise les formules (=, +, -, @) pour éviter l'injection dans Sheets. */
function sanitize_(value, max) {
  var s = String(value == null ? "" : value).replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
