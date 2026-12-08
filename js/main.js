/* =====================================================================
   DIGITAL BUSINESS REVOLUTION 2027 — Scripts de la landing page
   Aucune dépendance. Toute la configuration est dans js/config.js
   ===================================================================== */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o && o[k] !== undefined ? o[k] : undefined; }, CFG);
  }
  function clean(v) { return typeof v === "string" ? v.trim() : ""; }

  /* ---------------------------------------------------------------
     1. Application de la configuration
     --------------------------------------------------------------- */
  var waNumber = clean(CFG.whatsappNumber).replace(/[^\d]/g, "");
  var email = clean(CFG.email);
  var yomi = clean(CFG.yomiStoreUrl);

  var waNumber2 = clean(CFG.whatsappNumber2).replace(/[^\d]/g, "");
  var trainerCfg = CFG.trainer || {};
  function url(v) { v = clean(v); return /^https?:\/\//i.test(v) ? v : ""; }
  function waLink(n) { return n ? "https://wa.me/" + n + "?text=" + encodeURIComponent(CFG.whatsappMessage || "") : ""; }

  var links = {
    whatsapp: waLink(waNumber),
    whatsapp2: waLink(waNumber2),
    email: email ? "mailto:" + email : "",
    yomi: url(yomi),
    appointment: url(CFG.appointmentUrl),
    portfolio: url(trainerCfg.portfolio),
    trainerLinkedin: url(trainerCfg.linkedin)
  };

  // Affichage lisible des numéros : 224610324403 → +224 610 32 44 03
  function formatPhone(d) {
    if (!d) return "";
    var cc = /^(224|221|225|223|40|33|32|1)/.exec(d);
    var code = cc ? cc[1] : d.slice(0, 3);
    var rest = d.slice(code.length);
    var groups = code === "224" && rest.length === 9 ? [rest.slice(0, 3), rest.slice(3, 5), rest.slice(5, 7), rest.slice(7)]
      : rest.match(/.{1,3}/g);
    return "+" + code + " " + groups.join(" ");
  }
  $$("[data-phone]").forEach(function (el) {
    var n = clean(CFG[el.getAttribute("data-phone")]).replace(/[^\d]/g, "");
    if (n) el.textContent = formatPhone(n);
  });

  // Textes configurables
  $$("[data-cfg]").forEach(function (el) {
    var val = clean(get(el.getAttribute("data-cfg")));
    if (!val) {
      var fb = el.getAttribute("data-fallback");
      if (fb) el.textContent = fb;
      return;
    }
    el.textContent = val;
    if (el.tagName === "DD" && /à confirmer/i.test(val)) el.classList.add("is-pending");
  });

  // Éléments affichés uniquement si l'info existe (aucun faux lien)
  $$("[data-show-if]").forEach(function (el) {
    if (!links[el.getAttribute("data-show-if")]) el.hidden = true;
  });

  // Liens
  $$("[data-link]").forEach(function (el) {
    var key = el.getAttribute("data-link");
    var url = links[key];
    if (url) {
      el.setAttribute("href", url);
      if (key !== "email") { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); }
    } else {
      var pending = el.getAttribute("data-pending-label");
      el.removeAttribute("href");
      el.setAttribute("aria-disabled", "true");
      el.classList.add("is-disabled");
      if (pending) {
        el.setAttribute("title", "Le lien sera bientôt disponible");
        var label = Array.prototype.find.call(el.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
        if (label) label.textContent = " " + pending + " ";
      }
    }
  });

  // Réseaux sociaux
  var socialsBox = $("[data-socials]");
  if (socialsBox) {
    var names = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", linkedin: "LinkedIn" };
    var social = CFG.social || {};
    Object.keys(names).forEach(function (k) {
      var url = clean(social[k]);
      if (!/^https?:\/\//i.test(url)) return;
      var a = document.createElement("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", names[k]);
      a.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-' + k + '"/></svg>';
      socialsBox.appendChild(a);
    });
    if (!socialsBox.children.length) socialsBox.hidden = true;
  }

  // Photo du formateur
  var trainer = CFG.trainer || {};
  var photo = clean(trainer.photo);
  var img = $("[data-trainer-photo]");
  if (photo && img) {
    img.onload = function () { img.hidden = false; var ph = $("[data-trainer-placeholder]"); if (ph) ph.hidden = true; };
    img.src = photo;
    if (clean(trainer.name)) img.alt = "Photo de " + clean(trainer.name);
  }

  // Programmes des piliers : nombre de points + repliés sur téléphone
  var isPhone = window.matchMedia("(max-width: 639px)").matches;
  $$(".pillar__program").forEach(function (d) {
    var n = $$("li", d).length;
    var label = $("summary span", d);
    if (label) label.insertAdjacentHTML("beforeend", ' <span class="pillar__count">' + n + " points</span>");
    if (isPhone) d.removeAttribute("open");
  });

  /* ---------------------------------------------------------------
     2. Navigation
     --------------------------------------------------------------- */
  var header = $(".header");
  var nav = $("#nav");
  var toggle = $(".nav-toggle");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    toggle.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
  }
  toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------------
     3. Animations d'apparition, lien actif, barre mobile
     --------------------------------------------------------------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });

    var navLinks = $$(".nav__list a");
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) { var s = $(a.getAttribute("href")); if (s) spy.observe(s); });

    // Barre d'inscription mobile : visible dès qu'on a défilé, cachée sur le formulaire
    var bar = $(".mobile-cta");
    var formIn = false;
    function updateBar() { bar.classList.toggle("is-visible", window.scrollY > 500 && !formIn); }
    window.addEventListener("scroll", updateBar, { passive: true });
    new IntersectionObserver(function (e) { formIn = e[0].isIntersecting; updateBar(); }, { threshold: 0.05 }).observe($("#inscription"));
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------------------------------------------------------------
     4. Formulaire d'inscription (Google Apps Script → Google Sheets)
     --------------------------------------------------------------- */
  var form = $("#register-form");
  if (!form) return;

  var statusBox = $(".form__status", form);
  var submitBtn = $(".form__submit", form);
  var success = $("#register-success");
  var startedAt = Date.now();
  var COOLDOWN_MS = 60 * 1000;
  var MIN_FILL_MS = 4000;

  var rules = {
    fullName: function (v) { return v.length >= 3 ? "" : "Indique ton nom complet."; },
    whatsapp: function (v) {
      var digits = v.replace(/[^\d]/g, "");
      if (!/^\+|^00/.test(v.trim())) return "Ajoute l'indicatif du pays (ex. : +224).";
      return digits.length >= 8 && digits.length <= 16 ? "" : "Numéro WhatsApp invalide.";
    },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Adresse e-mail invalide."; },
    country: function (v) { return v.length >= 2 ? "" : "Indique ton pays de résidence."; },
    situation: function (v) { return v ? "" : "Choisis ta situation actuelle."; },
    interest: function (v) { return v ? "" : "Choisis une thématique."; },
    goal: function (v) { return v.length >= 5 ? "" : "Décris en quelques mots ton objectif pour 2027."; },
    consent: function (v) { return v ? "" : "Ton accord est nécessaire pour traiter ton inscription."; }
  };

  function fieldValue(name) {
    var el = form.elements[name];
    if (!el) return "";
    if (el instanceof RadioNodeList) return el.value || "";
    if (el.type === "checkbox") return el.checked ? "oui" : "";
    return (el.value || "").trim();
  }
  function fieldBox(name) {
    var el = form.elements[name];
    var node = el instanceof RadioNodeList ? el[0] : el;
    return node && node.closest(".field");
  }
  function showError(name, msg) {
    var box = fieldBox(name);
    if (!box) return;
    box.classList.toggle("has-error", !!msg);
    box.classList.toggle("fieldset-error", !!msg && box.tagName === "FIELDSET");
    var p = $(".field__error", box);
    if (p) p.textContent = msg;
    var input = form.elements[name];
    if (input && !(input instanceof RadioNodeList)) input.setAttribute("aria-invalid", msg ? "true" : "false");
  }
  function validate() {
    var firstInvalid = null;
    Object.keys(rules).forEach(function (name) {
      var msg = rules[name](fieldValue(name));
      showError(name, msg);
      if (msg && !firstInvalid) firstInvalid = name;
    });
    return firstInvalid;
  }

  // Validation à la volée après une première erreur
  Object.keys(rules).forEach(function (name) {
    var el = form.elements[name];
    var nodes = el instanceof RadioNodeList ? Array.prototype.slice.call(el) : [el];
    nodes.forEach(function (n) {
      n.addEventListener("change", function () { if (fieldBox(name).classList.contains("has-error")) showError(name, rules[name](fieldValue(name))); });
      n.addEventListener("input", function () { if (fieldBox(name).classList.contains("has-error")) showError(name, rules[name](fieldValue(name))); });
    });
  });

  function setStatus(html, type) {
    statusBox.innerHTML = html;
    statusBox.classList.toggle("is-info", type === "info");
    statusBox.hidden = !html;
  }
  function waFallback() {
    return links.whatsapp ? ' Tu peux aussi <a href="' + links.whatsapp + '" target="_blank" rel="noopener">contacter l\'organisateur sur WhatsApp</a>.' : "";
  }
  function setLoading(on) {
    submitBtn.classList.toggle("is-loading", on);
    submitBtn.disabled = on;
    $(".form__submit-label", submitBtn).textContent = on ? "ENVOI EN COURS…" : "JE RÉSERVE MA PLACE";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    setStatus("");

    var invalid = validate();
    if (invalid) {
      var el = form.elements[invalid];
      (el instanceof RadioNodeList ? el[0] : el).focus();
      return;
    }

    // Anti-spam côté navigateur
    if (form.elements.website.value) return; // robot : on ignore silencieusement
    if (Date.now() - startedAt < MIN_FILL_MS) {
      setStatus("Merci de vérifier tes informations avant d'envoyer.", "info");
      return;
    }
    var last = Number(localStorage.getItem("dbr_last_submit") || 0);
    if (Date.now() - last < COOLDOWN_MS) {
      setStatus("Une inscription vient déjà d'être envoyée depuis cet appareil. Patiente une minute avant de réessayer.", "info");
      return;
    }

    var endpoint = clean(CFG.formEndpoint);
    if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(endpoint)) {
      setStatus("Les inscriptions en ligne ne sont pas encore ouvertes : le formulaire n'est pas encore connecté. Réessaie un peu plus tard." + waFallback(), "info");
      console.warn("[DBR 2027] formEndpoint non configuré dans js/config.js — voir README.md");
      return;
    }

    var data = new URLSearchParams();
    ["fullName", "whatsapp", "email", "country", "situation", "interest", "goal", "consent", "website"].forEach(function (n) {
      data.append(n, fieldValue(n));
    });
    data.append("elapsedMs", String(Date.now() - startedAt));
    data.append("source", location.href.split("#")[0]);

    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 20000) : null;
    setLoading(true);

    fetch(endpoint, { method: "POST", body: data, signal: ctrl ? ctrl.signal : undefined })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (!json || json.ok !== true) throw new Error((json && json.error) || "Réponse invalide");
        localStorage.setItem("dbr_last_submit", String(Date.now()));
        $("[data-success-name]").textContent = fieldValue("fullName").split(" ")[0];
        form.hidden = true;
        success.hidden = false;
        success.focus();
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      })
      .catch(function (err) {
        console.error("[DBR 2027] Échec de l'envoi :", err);
        setStatus("Oups, l'envoi n'a pas abouti. Vérifie ta connexion Internet puis réessaie." + waFallback());
      })
      .then(function () { if (timer) clearTimeout(timer); setLoading(false); });
  });

  var resetBtn = $("[data-reset-form]");
  if (resetBtn) resetBtn.addEventListener("click", function () {
    form.reset();
    startedAt = Date.now();
    success.hidden = true;
    form.hidden = false;
    form.elements.fullName.focus();
  });
})();
