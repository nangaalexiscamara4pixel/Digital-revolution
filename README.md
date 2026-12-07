# DIGITAL BUSINESS REVOLUTION 2027 — Landing page

Landing page de la masterclass de fin d'année 2026 **« Triangle du succès en 2027 »**.
*De l'idée à ton premier business digital. Prépare aujourd'hui les opportunités de demain.*

🌐 **En ligne :** https://digital-business-revolution-2027.vercel.app
📦 **Dépôt :** https://github.com/nangaalexiscamara4pixel/Digital-revolution — chaque `git push` sur `main` redéploie automatiquement le site.

Site 100 % statique (HTML5 + CSS3 + JavaScript, sans framework ni build), hébergeable gratuitement sur **GitHub + Vercel**.
Le formulaire d'inscription envoie de vraies données vers **Google Sheets** via **Google Apps Script** (gratuit).

---

## 1. Structure du projet

```
├── index.html                  ← la landing page (12 sections)
├── confidentialite.html        ← politique de confidentialité
├── css/
│   └── style.css               ← tout le design (mobile-first)
├── js/
│   ├── config.js               ← ⭐ LE fichier à modifier (infos, liens, formulaire)
│   └── main.js                 ← navigation, animations, formulaire
├── assets/images/
│   ├── favicon.svg             ← icône de l'onglet
│   ├── apple-touch-icon.png    ← icône sur l'écran d'accueil mobile
│   └── og-image.png            ← image de partage Facebook / WhatsApp (1200×630)
├── google-apps-script/
│   └── Code.gs                 ← code à coller dans Google Apps Script (réception du formulaire)
├── tools/
│   └── og-image.html           ← modèle pour régénérer l'image de partage
├── vercel.json                 ← configuration Vercel (en-têtes de sécurité, cache)
├── robots.txt / sitemap.xml    ← SEO
└── README.md
```

Les sections de la page : Hero · Problème & opportunité · 3 piliers · Approche pratique · Accompagnement 2027 · Boutique en ligne / Yomi Store · Pour qui ? · Formateur · Inscription · FAQ · Appel final · Footer.
S'y ajoutent un bouton WhatsApp flottant et une barre « Je réserve ma place » sur mobile.

---

## 2. ✅ Éléments à remplacer AVANT la publication

Tout se fait dans **`js/config.js`**, sauf mention contraire.

| Élément | Où | Exemple |
|---|---|---|
| Numéro WhatsApp principal | `whatsappNumber` | `"224620000000"` (chiffres seuls, sans `+`) |
| Numéro WhatsApp secondaire (facultatif) | `whatsappNumber2` | `"40757256574"` |
| Lien de prise de rendez-vous | `appointmentUrl` | `"https://…"` |
| Portfolio / LinkedIn du formateur | `trainer.portfolio`, `trainer.linkedin` | `"https://…"` |
| E-mail de contact | `email` | `"contact@mondomaine.com"` |
| Date exacte | `event.date` | `"Samedi 19 décembre 2026"` |
| Horaires | `event.schedule` | `"10h – 17h (GMT)"` |
| Format | `event.format` | `"En ligne (Zoom)"` |
| Tarif | `event.price` | `"150 000 GNF"` |
| Modalités de participation | `event.participation` | `"Paiement Orange Money"` |
| Lien Yomi Store | `yomiStoreUrl` | `"https://…"` |
| Réseaux sociaux | `social.facebook`, `instagram`, `tiktok`, `youtube`, `linkedin` | `"https://facebook.com/…"` |
| Nom du formateur | `trainer.name` | `"Prénom Nom"` |
| Photo du formateur | `trainer.photo` + le fichier dans `assets/images/` | `"assets/images/formateur.jpg"` |
| Nom de l'organisateur (page confidentialité) | `organizerName` | `"Mon entreprise"` |
| URL du formulaire | `formEndpoint` | voir section 3 |
| **Domaine du site** | `index.html` (balises `canonical`, `og:url`, `og:image`, `twitter:image`), `robots.txt`, `sitemap.xml` | remplacer `VOTRE-DOMAINE.vercel.app` |

**Comportement « honnête » par défaut :**
- tant qu'une info pratique vaut `"À CONFIRMER"`, elle s'affiche avec un badge jaune ;
- tant qu'un lien est vide, le bouton correspondant est **masqué** (WhatsApp, e-mail, réseaux sociaux) ou affiché **désactivé** avec la mention « bientôt disponible » (Yomi Store) — aucun faux lien n'est jamais présenté comme fonctionnel ;
- tant que `formEndpoint` est vide, le formulaire n'enregistre rien et affiche clairement que les inscriptions ne sont pas encore ouvertes (pas de faux message de succès).

**Photo du formateur :** idéalement un portrait vertical (ratio 6:7, par ex. 600×700 px, JPG < 200 Ko). Place-la dans `assets/images/` puis indique son chemin dans `trainer.photo`.

---

## 3. Connecter le formulaire (Google Sheets — gratuit)

1. Va sur <https://sheets.google.com> et crée une feuille vide, par ex. **« Inscriptions DBR 2027 »**.
2. Dans la feuille : menu **Extensions → Apps Script**.
3. Supprime le code présent et **colle tout le contenu** de `google-apps-script/Code.gs`.
   - *(Optionnel)* renseigne `NOTIFY_EMAIL` en haut du fichier pour recevoir un e-mail à chaque inscription.
4. Clique sur 💾 **Enregistrer**.
5. Clique sur **Déployer → Nouveau déploiement**.
   - Roue dentée ⚙️ → type **Application Web**
   - *Exécuter en tant que* : **Moi**
   - *Qui a accès* : **Tout le monde**
   - Clique sur **Déployer**, puis **Autoriser l'accès** et choisis ton compte Google
     (si Google affiche « Application non validée » : *Paramètres avancés → Accéder au projet*. C'est normal, c'est ton propre script).
6. Copie l'**URL de l'application Web** (elle se termine par `/exec`).
7. Colle-la dans `js/config.js` :
   ```js
   formEndpoint: "https://script.google.com/macros/s/XXXXXXXX/exec"
   ```
8. Test : ouvre l'URL `/exec` dans ton navigateur → tu dois voir `{"ok":true,"message":"Endpoint d'inscription DBR 2027 opérationnel."}`.
   Puis remplis le formulaire du site : une ligne apparaît dans l'onglet **Inscriptions** de la feuille.

> ⚠️ Si tu modifies `Code.gs` plus tard : **Déployer → Gérer les déploiements → ✏️ Modifier → Version : Nouvelle version → Déployer**. L'URL reste la même.

**Consulter les inscriptions :** il suffit d'ouvrir la feuille Google Sheets (export Excel/CSV possible via *Fichier → Télécharger*).

**Protection contre les abus intégrée :**
- champ piège invisible (*honeypot*) qui piège les robots ;
- délai minimum de remplissage (un robot remplit en moins de 3 s) ;
- blocage des envois répétés depuis le même appareil (1 min) ;
- côté serveur : validation des champs, longueur maximale, neutralisation des formules dans Sheets, anti-doublon (même WhatsApp + e-mail pendant 10 min) et limite globale de 30 inscriptions / minute.

---

## 4. Modifier le site

- **Textes** : directement dans `index.html` (chaque section est repérée par un commentaire `<!-- ===== N. NOM ===== -->`).
- **Couleurs / typographies** : variables en haut de `css/style.css` (`--violet`, `--blue`, `--cyan`, `--bg`…).
- **FAQ** : chaque question est un bloc `<details class="faq__item">` dans `index.html` — copie-colle un bloc pour en ajouter une.
- **Image de partage** : modifie `tools/og-image.html`, ouvre-le dans Chrome à 1200×630 et fais une capture, ou remplace simplement `assets/images/og-image.png` par ton visuel (1200×630 px).

**Tester en local :** double-clique sur `index.html`, ou pour un rendu identique au serveur :
```bash
npx serve .
```
puis ouvre <http://localhost:3000>.

---

## 5. Envoyer le projet sur GitHub

1. Crée un compte sur <https://github.com> (gratuit).
2. Clique sur **New repository** → nom : `digital-business-revolution-2027` → **Public** ou **Private** → **Create repository**.
3. Dans un terminal ouvert dans le dossier du projet :
   ```bash
   git init
   git add .
   git commit -m "Landing page DIGITAL BUSINESS REVOLUTION 2027"
   git branch -M main
   git remote add origin https://github.com/TON-COMPTE/digital-business-revolution-2027.git
   git push -u origin main
   ```
   *(Sans terminal : sur la page du dépôt, « uploading an existing file » → glisse-dépose tous les fichiers et dossiers → Commit.)*

Le fichier `.gitignore` exclut le document Word de consignes et les fichiers système.

---

## 6. Déployer gratuitement sur Vercel

1. Va sur <https://vercel.com> → **Sign up** avec ton compte GitHub (plan *Hobby*, gratuit).
2. **Add New… → Project** → importe le dépôt `digital-business-revolution-2027`.
3. Réglages :
   - *Framework Preset* : **Other**
   - *Build Command* : laisser vide
   - *Output Directory* : laisser vide (racine)
4. **Deploy**. Ton site est en ligne en quelques secondes sur `https://xxxx.vercel.app`.
5. Remplace `VOTRE-DOMAINE.vercel.app` par ce domaine dans `index.html`, `robots.txt` et `sitemap.xml`, puis fais un nouveau `git push` : **Vercel redéploie automatiquement à chaque push**.
6. *(Optionnel)* Domaine personnalisé : Vercel → *Project → Settings → Domains*.

**Vérifier l'aperçu de partage :** colle l'URL dans le [Débogueur de partage Facebook](https://developers.facebook.com/tools/debug/) et clique sur « Scrape Again » après chaque changement de l'image.

---

## 7. Checklist avant le lancement

- [ ] `js/config.js` : WhatsApp, e-mail, date, horaires, format, tarif, modalités
- [ ] Lien Yomi Store et réseaux sociaux renseignés (ou laissés vides)
- [ ] Nom + photo du formateur
- [ ] Formulaire connecté et testé (une ligne apparaît dans Google Sheets)
- [ ] Domaine remplacé dans `index.html`, `robots.txt`, `sitemap.xml`
- [ ] Aperçu Facebook / WhatsApp vérifié
- [ ] Test sur un vrai smartphone (menu, boutons, formulaire, bouton WhatsApp)

---

## 8. Règles éditoriales respectées

Pas de faux témoignages, pas de faux compteur de participants, pas de date ni de prix inventés, aucune promesse de revenus, aucun diplôme ou certification inventé pour le formateur, aucune condition de partenariat Yomi Store inventée, aucun service payant requis, aucune API d'IA payante.
