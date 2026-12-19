/* Hive : navigation commune, rendu des listes et interactions. Aucune dépendance. */
(function () {
  "use strict";

  var D = window.HIVE_DATA;
  var PAGE = document.body.getAttribute("data-page");

  /* ---------- Icônes (mêmes tracés que les maquettes) ---------- */
  var I = {
    check: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.4 2.4 4.6-5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    hourglass: '<path d="M7 3.5h10M7 20.5h10M8 3.5c0 4.5 4 5.5 4 8.5s-4 4-4 8.5M16 3.5c0 4.5-4 5.5-4 8.5s4 4 4 8.5"/>',
    food: '<path d="M7 3v7a2 2 0 0 0 2 2v9M7 3v4M10 3v4M10 7a2 2 0 0 1-2 2M17 3c-1.7 0-3 2.2-3 5.5S15.3 13 17 13v8"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8.5-8.5M16 7l2.5 2.5M14 9l2 2"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    bell: '<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    bus: '<rect x="5" y="4" width="14" height="13" rx="2.5"/><path d="M5 11h14M8 20v-3M16 20v-3"/>',
    cal: '<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    shield: '<path d="M12 3.5 5 6v5.5c0 4.3 3 7.6 7 9 4-1.4 7-4.7 7-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19c.6-3 3-4.6 6-4.6s5.4 1.6 6 4.6"/><path d="M16 5.6a3.2 3.2 0 0 1 0 6M17.5 14.6c1.8.5 3 1.9 3.5 4.4"/>',
    box: '<path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z"/><path d="M4 8.5 12 13l8-4.5M12 13v7"/>',
    chair: '<path d="M7 4h10v8H7z"/><path d="M5 12h14v3H5zM7 15v5M17 15v5"/>',
    bike: '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9 8.5 6H7M14 6h2"/>',
    calc: '<rect x="6" y="3.5" width="12" height="17" rx="2"/><path d="M9 7.5h6M9 12h.01M12 12h.01M15 12h.01M9 15.5h.01M12 15.5h.01M15 15.5h.01"/>',
    micro: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><rect x="6" y="8.5" width="9" height="7" rx="1"/><path d="M18 9.5v.01M18 12.5v.01"/>',
    book: '<path d="M5 4.5h10.5A2.5 2.5 0 0 1 18 7v12.5H7.5A2.5 2.5 0 0 1 5 17z"/><path d="M5 17a2.5 2.5 0 0 1 2.5-2.5H18"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    spark: '<path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4M6 6l2.8 2.8M15.2 15.2 18 18M6 18l2.8-2.8M15.2 8.8 18 6"/>',
    chart: '<path d="M4 19.5h16"/><path d="M6.5 16v-4M11 16V8M15.5 16v-6M20 16V5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
    flag: '<path d="M6 21V4"/><path d="M6 4.5h11l-2.2 4 2.2 4H6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    cart: '<path d="M4 5h2l2 10h9.5l2-7H7"/><circle cx="9.5" cy="19" r="1.3"/><circle cx="17" cy="19" r="1.3"/>',
    wash: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 6.5h.01M11 6.5h.01"/>',
    cross: '<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    rocket: '<path d="M12 3c3 1.5 5 4.8 5 8.5V15l-2.5 2h-5L7 15v-3.5C7 7.8 9 4.5 12 3z"/><circle cx="12" cy="10" r="1.6"/><path d="M9.5 17.5 8 21M14.5 17.5 16 21"/>',
    building: '<path d="M5 20.5V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5v15"/><path d="M15 10h3.5A1.5 1.5 0 0 1 20 11.5v9M3.5 20.5h17"/><path d="M8.5 8h3M8.5 11.5h3M8.5 15h3"/>',
    diamond: '<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M9.5 4 8 9l4 11 4-11-1.5-5"/>',
    chat: '<path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 17h-7l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 5z"/><path d="M8 10h8M8 13h5"/>',
    ticket: '<path d="M3.5 8A1.5 1.5 0 0 1 5 6.5h14A1.5 1.5 0 0 1 20.5 8v2.2a1.8 1.8 0 0 0 0 3.6V16a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 16v-2.2a1.8 1.8 0 0 0 0-3.6z"/><path d="M14.5 7v1.5M14.5 11.25v1.5M14.5 15.5V17"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
    shop: '<path d="M4.5 9 6 4.5h12L19.5 9"/><path d="M4.5 9h15v1.5a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0z"/><path d="M6 13v6.5h12V13"/>',
    route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',
    invest: '<path d="M4 19.5h16"/><path d="m5 15 4.5-4.5 3.5 3.5L19 8"/><path d="M15 8h4v4"/>',
    me: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>'
  };
  var STAR = '<path d="M12 3.6l2.5 5.1 5.6.8-4 3.9.9 5.6L12 16.4 7 19l.9-5.6-4-3.9 5.6-.8z"/>';

  var NAV = [
    ["logements", "Logements", "index.html", "home"],
    ["appartement", "Mon appartement", "mon-appartement.html", "building", "connecte"],
    ["marche", "Marché", "marche.html", "shop", "bientot"],
    ["parcours", "Parcours", "parcours.html", "route"],
    ["investir", "Investir", "investir.html", "invest", "bientot"],
    ["moi", "Compte", "compte.html", "me", "mobile"]
  ];
  var SECTION = { logements: "logements", logement: "logements", proposer: "logements", marche: "marche", parcours: "parcours", explorer: "parcours", investir: "investir", compte: "moi", admin: "moi", cgu: "moi", appartement: "appartement" };
  /* Rubriques fermées aux élèves (« arrive bientôt », clics comptés dans interets) ; l'admin y accède. Mon appartement fermé le 04/12. */
  var BIENTOT = { marche: true, investir: true, appartement: true };
  var NOM_BIENTOT = { marche: "Le marché entre étudiants", investir: "L'espace Investir", appartement: "Mon appartement" };

  /* ---------- Outils ---------- */
  function svg(name, size) {
    var s = size || 18;
    return '<svg aria-hidden="true" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + (I[name] || "") + "</svg>";
  }
  function ico(name, extra) { return '<span class="ico' + (extra ? " " + extra : "") + '">' + svg(name) + "</span>"; }
  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fr(n) { return Number(n).toFixed(1).replace(".", ","); }
  function euros(n) { return Number(n).toLocaleString("fr-FR", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + "\u00a0€"; }
  function norm(t) { return String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function stars(n) {
    var out = "";
    for (var i = 0; i < 5; i++) {
      var on = i < Math.round(n);
      out += '<svg aria-hidden="true" viewBox="0 0 24 24" style="fill:' + (on ? "#322C26" : "none") + '" stroke="#322C26" stroke-width="1.6" stroke-linejoin="round">' + STAR + "</svg>";
    }
    return '<span class="stars" role="img" aria-label="Note ' + fr(n) + ' sur 5">' + out + "</span>";
  }
  function tags(list) {
    return '<div class="tags">' + list.map(function (t) {
      return '<span class="tag' + (t[1] ? " tag--fill" : "") + '">' + (t[2] ? ico(t[2]) : "") + esc(t[0]) + "</span>";
    }).join("") + "</div>";
  }

  var store = {
    get: function (k, def) {
      try { var v = window.localStorage.getItem("hive." + k); return v === null ? def : JSON.parse(v); } catch (e) { return def; }
    },
    set: function (k, v) {
      try { window.localStorage.setItem("hive." + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible : on garde l'état en mémoire */ }
    }
  };

  /* Origine de la visite (07/12) : premier contact gardé 30 jours dans le navigateur (UTM d'une pub ou d'un lien tracké,
     sinon le site d'où l'on vient), envoyé avec la création du compte (métadonnées de signUp) puis recopié dans le profil
     par le déclencheur creer_profil. Le compte est créé dans le navigateur de la pub, même si la confirmation du mail s'ouvre ailleurs. */
  var UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  function noterOrigine() {
    try {
      var q = new URLSearchParams(window.location.search), o = {}, ref = "";
      UTM.forEach(function (k) { var v = (q.get(k) || "").trim().slice(0, 120); if (v) o[k] = v; });
      /* Parrainage (19/12) : hive-student.fr/?parrain=CODE */
      var pc = (q.get("parrain") || "").trim().toLowerCase();
      if (/^[a-z0-9]{6,12}$/.test(pc)) {
        var dp = store.get("parrain", null);
        if (!dp || !dp.le || Date.now() - Date.parse(dp.le) > 30 * 864e5) store.set("parrain", { code: pc, le: new Date().toISOString() });
        if (!o.utm_source) { o.utm_source = "parrainage"; o.utm_medium = "lien"; o.utm_campaign = pc; }
        track("parrainage_visite");
      }
      try {
        var r = document.referrer ? new URL(document.referrer) : null;
        if (r && /^https?:$/.test(r.protocol) && r.hostname && r.hostname !== window.location.hostname) ref = r.hostname.replace(/^www\./, "").slice(0, 120);
      } catch (e) { /* referrer illisible */ }
      if (!o.utm_source && !ref) return;
      var deja = store.get("origine", null);
      if (deja && deja.le && Date.now() - Date.parse(deja.le) < 30 * 864e5) return;
      o.referent = ref || null;
      o.page = (window.location.pathname.split("/").pop() || "index.html").slice(0, 120);
      o.le = new Date().toISOString();
      store.set("origine", o);
    } catch (e) { /* jamais bloquant */ }
  }
  function origineMeta() {
    var o = store.get("origine", null) || {}, d = {};
    UTM.forEach(function (k) { if (o[k]) d[k] = o[k]; });
    if (o.referent) d.origine_referent = o.referent;
    if (o.page) d.origine_page = o.page;
    if (o.le) d.origine_le = o.le;
    return d;
  }
  noterOrigine();

  var toastTimer;
  function toast(msg) {
    var t = $(".toast");
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-visible"); }, 3200);
  }

  /* ---------- Cadre commun : barre latérale, barre du bas, en-tête mobile ---------- */
  function shell() {
    var cur = SECTION[PAGE];
    var app = $(".app");

    function links(withPill) {
      /* « Mon appartement » : menu de côté seulement (la barre du bas garde 5 rubriques), visible une fois connecté */
      return NAV.filter(function (n) { return withPill ? n[4] !== "connecte" : n[4] !== "mobile"; }).map(function (n) {
        var icone = n[0] === "moi" ? '<span class="avatar avatar--nav" data-avatar aria-hidden="true">' + svg("me", 18) + "</span>" : svg(n[3], withPill ? 22 : 20);
        var inner = withPill ? '<span class="pill">' + icone + '</span><span data-nav-label="' + n[0] + '">' + n[1] + "</span>" : icone + n[1];
        var soon = n[4] === "bientot" || !!BIENTOT[n[0]];
        return '<a href="' + n[2] + '"' + (n[0] === cur ? ' aria-current="page"' : "") + (n[4] === "connecte" ? " data-connecte hidden" : "") +
          (soon ? ' class="is-soon" data-bientot="' + n[0] + '" aria-disabled="true" title="Bientôt disponible"' : "") + ">" + inner +
          (soon && !withPill ? '<span class="soon-tag">Bientôt</span>' : "") + "</a>";
      }).join("");
    }

    if (BIENTOT[PAGE]) document.body.classList.add("attente-acces");
    var side = document.createElement("aside");
    side.className = "sidebar";
    side.innerHTML =
      '<a class="brand" href="index.html"><img src="assets/img/logo.png" alt="" width="30" height="30"><span>HIVE</span></a>' +
      '<nav aria-label="Navigation principale">' + links(false) + "</nav>" +
      '<a class="side-link" href="proposer.html">' + svg("key", 18) + "Proposer un logement</a>" +
      '<a class="profile glass" href="compte.html" data-profil-carte' + (cur === "moi" ? ' aria-current="page"' : "") + '><span class="avatar" data-avatar aria-hidden="true">' + svg("me", 18) + "</span>" +
      '<span><strong data-profil-nom>Mon compte</strong><span class="muted" data-profil-sous>Se connecter</span></span></a>';
    app.insertBefore(side, app.firstChild);

    var top = document.createElement("div");
    top.className = "topbar topbar--mobile";
    top.innerHTML = '<a class="brand" href="index.html"><img src="assets/img/logo.png" alt="" width="30" height="30"><span>HIVE</span></a>' +
      '<span class="topbar__actions"><a class="top-link" href="mon-appartement.html" data-connecte hidden aria-label="Mon appartement" title="Mon appartement"' + (cur === "appartement" ? ' aria-current="page"' : "") + (BIENTOT.appartement ? ' data-bientot="appartement" aria-disabled="true"' : "") + ">" + svg("building", 20) + "</a>" +
      '<a class="avatar avatar--top" href="compte.html" data-avatar aria-label="Mon compte">' + svg("me", 18) + "</a></span>";
    var page = $(".page");
    page.insertBefore(top, page.firstChild);
    document.body.classList.add("shell-ok");

    var nav = document.createElement("nav");
    nav.className = "bottom-nav";
    nav.setAttribute("aria-label", "Navigation principale");
    nav.innerHTML = links(true);
    document.body.appendChild(nav);

    var fade = document.createElement("div");
    fade.className = "fade";
    fade.setAttribute("aria-hidden", "true");
    document.body.appendChild(fade);

    var t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.setAttribute("aria-live", "polite");
    document.body.appendChild(t);

    document.addEventListener("click", function (e) {
      var m = e.target.closest("[data-toast]");
      if (m) toast(m.getAttribute("data-toast"));
      var sortant = e.target.closest("a[href]");
      if (sortant && /^https?:/i.test(sortant.href) && sortant.host !== location.host) {
        var typ = sortant.getAttribute("data-clic") || (/amazon/i.test(sortant.host) ? "livre" : "site");
        track("lien_" + typ);
        var cl = sb();
        if (cl && !(CTX && CTX.admin)) cl.from("clics_liens").insert({ page: String(PAGE || "").slice(0, 40), type: typ,
          libelle: (sortant.getAttribute("data-clic-libelle") || sortant.textContent || "").replace(/\s+/g, " ").trim().slice(0, 200), url: sortant.href.slice(0, 500) }).then(function () {}, function () {});
      }
      var b = e.target.closest("[data-bientot]");
      if (b) {
        e.preventDefault();
        var rub = b.getAttribute("data-bientot");
        toast((NOM_BIENTOT[rub] || "Cette rubrique") + " arrive bientôt. Merci de ton intérêt !");
        track("clic_bientot_" + rub);
        var c = sb();
        if (c) c.from("interets").insert({ rubrique: rub }).then(function () {}, function () {});
      }
    });

    $$("[data-icon]").forEach(function (el) { el.innerHTML = svg(el.getAttribute("data-icon")); });
  }

  /* ---------- Base de données (Supabase) ---------- */
  var RECUPERATION = /type=recovery/.test(window.location.hash);
  var AJOUT = new URLSearchParams(window.location.search).get("ajout");
  var sbClient = null;
  function sb() {
    if (!sbClient && window.supabase && D.supabase) {
      sbClient = window.supabase.createClient(D.supabase.url, D.supabase.cle, { auth: { persistSession: true, storageKey: "hive.auth" } });
    }
    return sbClient;
  }
  /* Session et profil de l'élève connecté : { session, profil } */
  async function moi() {
    var c = sb();
    if (!c) return { session: null, profil: null };
    var s = (await c.auth.getSession()).data.session;
    if (!s) return { session: null, profil: null };
    var r = await c.from("profils").select("*").eq("id", s.user.id).maybeSingle();
    return { session: s, profil: r.data || null };
  }
  function estValide(m) { return !!(m.profil && m.profil.statut_compte === "validé"); }

  /* Campus : liste validée (base), avec repli sur le campus par défaut si la base ne répond pas */
  var CAMPUS_LISTE = null;
  async function campusListe() {
    if (CAMPUS_LISTE) return CAMPUS_LISTE;
    var c = sb(), liste = [];
    if (c) {
      try {
        var r = await c.from("campus").select("id, nom, lieu, lat, lon, statut, autour").order("nom");
        if (!r.error && r.data) liste = r.data;
      } catch (e) { /* repli plus bas */ }
    }
    CAMPUS_LISTE = liste;
    return liste;
  }
  /* « KEDGE Business School · Marseille Luminy » → « KEDGE Luminy » ; « Montpellier Business School (MBS) · Paris » → « MBS Paris » */
  function campusCourt(c) {
    if (!c) return "";
    var parts = String(c.nom).split(" · ");
    if (parts.length < 2) return c.nom;
    var abr = parts[0].match(/\(([^)]+)\)/);
    var ecole = abr ? abr[1] : parts[0].replace(/ (Business School|business school|School of Management|School of Business|Business School Group|Education|Grande École)$/i, "");
    var mots = parts[1].split(" ");
    var lieu = mots.length > 1 && !/^(La|Le|Les|Sophia|Clermont)$/.test(mots[0]) ? mots[mots.length - 1] : parts[1];
    ecole = ecole.replace(/^HEC Paris$/, "HEC");
    if (ecole.toLowerCase().indexOf(lieu.split(/[- ]/)[0].toLowerCase()) !== -1) return ecole;
    return ecole + " " + lieu;
  }
  /* Ville d'un campus, tirée de son adresse (« …, 13009 Marseille » → « Marseille ») */
  function villeDe(cp) {
    var l = String((cp && cp.lieu) || "").replace(/\s*\([^)]*\)\s*$/, "").trim();
    var m = l.match(/\b\d{5}\s+([^,]+)\s*$/) || l.match(/\b\d{5}\s+([^,]+)/);
    if (m) return m[1].trim();
    var parts = l.split(",").map(function (x) { return x.trim(); }).filter(Boolean);
    return parts.length ? parts[parts.length - 1] : "";
  }
  /* Nom court de l'école (« KEDGE Business School » → « KEDGE », « Grenoble École de Management (GEM) » → « GEM ») */
  function ecoleCourte(cp) {
    var e = String((cp && cp.nom) || "").split(" · ")[0], abr = e.match(/\(([^)]+)\)/);
    return abr ? abr[1] : e.replace(/ (Business School|business school|School of Management|School of Business|Education|Grande École)$/i, "").replace(/^HEC Paris$/, "HEC");
  }
  /* Textes d'exemple : {ecole}, {campus} et {ville} prennent l'école, le campus et la ville de l'élève */
  function perso(t) {
    var cp = CTX && CTX.campus, v = cp ? villeDe(cp) : "";
    return String(t == null ? "" : t).replace(/\{ecole\}/g, cp ? ecoleCourte(cp) : "ton école").replace(/\{campus\}/g, cp ? campusCourt(cp) : "ton campus").replace(/\{ville\}/g, v || "ta ville");
  }
  /* École d'un campus (texte avant « · ») et rang dans le classement */
  function ecoleDe(cp) { return String((cp && cp.nom) || "").split(" · ")[0]; }
  function rangEcole(e) { var i = (CARR.classement || []).indexOf(e); return i < 0 ? 99 : i; }
  function distanceM(a, b) {
    var R = 6371000, r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r;
    var h = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) * Math.sin(dn / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function kmTxt(m) { return m >= 1000 ? String((m / 1000).toFixed(1)).replace(".", ",") + " km" : Math.round(m) + " m"; }

  var CTX = null;
  async function contexte() {
    if (CTX) return CTX;
    var m = await moi(), admin = false, c = sb();
    if (c && m.session) { try { admin = (await c.rpc("est_admin")).data === true; } catch (e) { admin = false; } }
    var liste = await campusListe();
    var campus = null;
    if (m.profil && m.profil.campus_id) campus = liste.filter(function (x) { return x.id === m.profil.campus_id; })[0] || null;
    /* Le campus choisi par l'élève à l'inscription ; aucun campus par défaut (visiteur ou profil sans campus) */
    CTX = { m: m, admin: admin, campus: campus, campusVu: campus, liste: liste };
    return CTX;
  }
  function initiales(p) { return ((p.prenom || "").charAt(0) + (p.nom || "").charAt(0)).toUpperCase() || (p.email || "?").charAt(0).toUpperCase(); }
  function majShell(ctx) {
    var p = ctx.m.profil, s = ctx.m.session;
    var nom = p ? ((p.prenom || "") + " " + (p.nom || "")).trim() : "";
    var sous = p ? (p.statut_compte === "validé" ? (ctx.campus ? campusCourt(ctx.campus) : (p.programme || "Compte validé")) : (p.statut_compte === "archivé" ? "Compte archivé" : "Inscription en cours")) : "Se connecter";
    $$("[data-profil-nom]").forEach(function (el) { el.textContent = nom || (s ? s.user.email : "Mon compte"); });
    $$("[data-profil-sous]").forEach(function (el) { el.textContent = s ? sous : "Se connecter ou créer un compte"; });
    $$("[data-avatar]").forEach(function (el) {
      if (s) { el.textContent = initiales(p || { email: s.user.email }); el.classList.add("avatar--init"); }
      else { el.innerHTML = svg("me", 18); el.classList.remove("avatar--init"); }
    });
    $$("[data-connecte]").forEach(function (el) { el.hidden = !s; });
    $$('[data-nav-label="moi"]').forEach(function (el) { el.textContent = p && p.prenom ? p.prenom : (s ? "Compte" : "Connexion"); });
    var alerte = dossierIncomplet(p);
    $$("[data-profil-carte], [data-avatar]").forEach(function (el) { el.classList.toggle("is-alerte", alerte); });
    if (!alerte) $$("[data-profil-carte], .avatar--top").forEach(function (el) { el.removeAttribute("title"); });
    if (alerte) {
      $$("[data-profil-sous]").forEach(function (el) { el.textContent = "Dossier à compléter"; });
      $$("[data-profil-carte], .avatar--top").forEach(function (el) { el.setAttribute("title", "Ton dossier est à compléter"); });
    }
    if (ctx.admin) $$("[data-bientot]").forEach(function (a) {
      a.removeAttribute("data-bientot"); a.removeAttribute("aria-disabled"); a.classList.remove("is-soon");
      if (a.getAttribute("title") === "Bientôt disponible") a.removeAttribute("title");
      var t = a.querySelector(".soon-tag"); if (t) t.remove();
    });
    $$("[data-campus]").forEach(function (el) { el.textContent = ctx.campus ? campusCourt(ctx.campus) : el.getAttribute("data-campus"); });
  }
  function pageBientot(rub) {
    var page = $(".page");
    $$(".page > :not(.topbar)").forEach(function (el) { el.remove(); });
    page.insertAdjacentHTML("beforeend", '<section class="glass card wait"><span class="bubble">' + svg(({ marche: "shop", investir: "invest", appartement: "building" })[rub] || "home", 22) + "</span>" +
      "<h2>" + (({ marche: "Le marché entre étudiants", investir: "Investir", appartement: "Mon appartement" })[rub] || "Cette rubrique") + " arrive bientôt</h2>" +
      '<p class="sub">Cette rubrique est en préparation. En attendant, Hive t\'aide à trouver ton logement.</p>' +
      '<a class="btn" href="index.html">Voir les logements</a></section>');
  }

  /* ---------- Mesure d'audience : Microsoft Clarity, seulement après accord ---------- */
  function track(evt) { try { if (window.clarity) window.clarity("event", evt); } catch (e) { /* rien */ } }
  function chargerClarity() {
    if (!D.clarity || window.clarity) return;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", D.clarity);
    // Accord donné via le bandeau : mesure d'audience oui, publicité non.
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  }
  function consentement() {
    if (!D.clarity) return;
    var choix = store.get("consentement", null);
    if (choix === "oui") { chargerClarity(); return; }
    if (choix === "non") return;
    var b = document.createElement("div");
    b.className = "consent glass";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Mesure d'audience");
    b.innerHTML = "<p>Hive mesure l'utilisation du site avec Microsoft Clarity (pages vues, clics) pour l'améliorer. Tu es d'accord ? <a href=\"cgu.html#cookies\">En savoir plus</a></p>" +
      '<div class="pack__actions"><button type="button" class="btn btn--sm" data-consent="oui">Accepter</button><button type="button" class="btn btn--ghost btn--sm" data-consent="non">Refuser</button></div>';
    document.body.appendChild(b);
    b.addEventListener("click", function (e) {
      var k = e.target.closest("[data-consent]");
      if (!k) return;
      store.set("consentement", k.getAttribute("data-consent"));
      if (k.getAttribute("data-consent") === "oui") chargerClarity();
      b.remove();
    });
  }

  /* ---------- Logements ---------- */
  var PHOTO_SECOURS = "assets/img/studio.png";
  var VISITES = false; // bouton « Demander une visite » masqué pour l'instant (décision du 30/11)
  var AUTOUR = { bibliotheque: ["book", "Bibliothèque"], sport: ["spark", "Salle de sport"], alimentaire: ["cart", "Supermarché"], gare: ["bus", "Gare TGV"] };
  function photoTag(src, alt, extra) {
    return '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" referrerpolicy="no-referrer"' + (extra || "") +
      " onerror=\"this.onerror=null;this.src='" + PHOTO_SECOURS + "'\">";
  }
  function surfaceTxt(s) { return String(Number(s)).replace(".", ",") + " m²"; }
  function avisTxt(n) { return n + (n > 1 ? " avis d'élèves" : " avis d'élève"); }
  function dispoTxt(l) {
    /* Date passée (15/12) : « Disponible maintenant » plutôt qu'une date dépassée */
    if (l.dispo_le && !bientot(l)) return "Disponible maintenant";
    if (l.dispo_le) return "Disponible le " + new Date(l.dispo_le + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    return l.dispo_txt || "Disponible";
  }
  function bientot(l) { return !!(l.dispo_le && new Date(l.dispo_le) > new Date()); }
  function meubleTxt(m) { return m === true ? "Meublé" : (m === false ? "Non meublé" : "Meublé à confirmer"); }
  function tagsDe(l) {
    var t = (l.tags || []).slice();
    if (l.visale) t.push(["Visale acceptée", false, "shield"]);
    if (l.premiere_location_ok) t.push(["Accepte une première location", false]);
    return t;
  }
  function minutesTxt(m) { return m >= 60 ? Math.floor(m / 60) + " h " + (m % 60 ? String(m % 60).padStart(2, "0") : "") : m + " min"; }

  /* Carte OpenStreetMap (Leaflet) */
  /* Adresses courtes (05/12) : hive-student.fr/compte au lieu de compte.html, / au lieu de index.html.
     GitHub Pages sert les deux formes : les anciennes adresses en .html restent valables. Rien ne change en local (file://). */
  var URLS_PROPRES = /(^|\.)hive-student\.fr$/.test(window.location.hostname) || window.HIVE_URLS_PROPRES === true;
  function propre(h) {
    if (!URLS_PROPRES || typeof h !== "string") return h;
    return h.replace(/^(\.\/)?([a-z0-9-]+)\.html(?=$|[?#])/, function (_, d, nom) { return nom === "index" ? "./" : nom; });
  }
  function avecHtml(href) {
    /* Liens de retour des mails Supabase : on garde la forme .html, déjà autorisée dans Supabase */
    var u = new URL(href, window.location.href);
    if (/\/$/.test(u.pathname)) u.pathname += "index.html";
    else if (!/\.[a-z0-9]+$/i.test(u.pathname)) u.pathname += ".html";
    return u.href;
  }
  function adressesCourtes() {
    if (!URLS_PROPRES) return;
    var p = window.location.pathname, net = p.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
    if (net !== p) history.replaceState(history.state, "", net + window.location.search + window.location.hash);
    function nettoyer(root) {
      if (!root || !root.querySelectorAll) return;
      var liens = root.tagName === "A" ? [root] : root.querySelectorAll('a[href*=".html"]');
      Array.prototype.forEach.call(liens, function (a) {
        var h = a.getAttribute("href"), n = propre(h);
        if (n !== h) a.setAttribute("href", n);
      });
    }
    nettoyer(document);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, nettoyer); });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  function carte(el, points, opts) {
    if (!window.L || !el) return null;
    var map = window.L.map(el, { scrollWheelZoom: false, attributionControl: true });
    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);
    var bounds = [];
    function poser(p) {
      var icon = window.L.divIcon({ className: "osm-pin" + (p.cls ? " " + p.cls : ""), html: "<span>" + esc(p.label) + "</span>", iconSize: null });
      var m = window.L.marker([p.lat, p.lon], { icon: icon, title: p.title || p.label, zIndexOffset: p.cls ? 1000 : 0 }).addTo(map);
      if (p.href) m.on("click", function () { window.location.href = propre(p.href); });
      return m;
    }
    /* Prix trop proches à l'écran : regroupés en une pastille « 4 logements · dès 560 € » qui zoome au clic (05/12) */
    var fixes = [], prix = [], calque = window.L.layerGroup().addTo(map);
    points.forEach(function (p) {
      bounds.push([p.lat, p.lon]);
      if (opts && opts.regrouper && !p.cls) prix.push(p); else fixes.push(poser(p));
    });
    function regrouper() {
      calque.clearLayers();
      var groupes = [];
      prix.forEach(function (p) {
        var pt = map.latLngToLayerPoint([p.lat, p.lon]);
        var g = groupes.filter(function (x) { return Math.abs(x.pt.x - pt.x) < 80 && Math.abs(x.pt.y - pt.y) < 28; })[0];
        if (g) g.items.push(p); else groupes.push({ pt: pt, items: [p] });
      });
      groupes.forEach(function (g) {
        if (g.items.length === 1) { calque.addLayer(poser(g.items[0])); return; }
        var min = Math.min.apply(null, g.items.map(function (x) { return x.prixNum || 0; }));
        var lat = g.items.reduce(function (s, x) { return s + x.lat; }, 0) / g.items.length;
        var lon = g.items.reduce(function (s, x) { return s + x.lon; }, 0) / g.items.length;
        var icon = window.L.divIcon({ className: "osm-pin osm-pin--groupe", html: "<span>" + g.items.length + " logements" + (min ? " · dès " + esc(euros(min)) : "") + "</span>", iconSize: null });
        var m = window.L.marker([lat, lon], { icon: icon, title: "Zoomer sur ces " + g.items.length + " logements" });
        m.on("click", function () {
          var b = window.L.latLngBounds(g.items.map(function (x) { return [x.lat, x.lon]; }));
          if (map.getZoom() >= 17 || b.getNorthEast().equals(b.getSouthWest())) map.setView(b.getCenter(), Math.min(map.getZoom() + 2, 19));
          else map.fitBounds(b, { padding: [50, 50], maxZoom: 18 });
        });
        calque.addLayer(m);
      });
    }
    if (bounds.length > 1) map.fitBounds(bounds, { padding: [30, 30], maxZoom: (opts && opts.maxZoom) || 15 });
    else if (bounds.length) map.setView(bounds[0], 15);
    if (prix.length) { regrouper(); map.on("zoomend", regrouper); }
    return map;
  }

  function bandeau(m) {
    if (!m.session) {
      return '<section class="lock glass"><span class="bubble">' + svg("lock", 20) + "</span><div><strong>Crée ton compte pour tout voir</strong>" +
        '<span class="muted">Adresse, toutes les photos, distances et le bouton pour postuler. ' + PHRASE_GRATUIT + "</span></div>" +
        '<a class="btn" href="compte.html">Créer mon compte</a></section>';
    }
    if (!estValide(m) && m.profil && m.profil.motif === "parcours") {
      return '<section class="lock glass"><span class="bubble">' + svg("home", 20) + "</span><div><strong>Tu cherches aussi un logement ?</strong>" +
        '<span class="muted">1 minute pour indiquer tes critères et accéder aux annonces vérifiées.</span></div>' +
        '<a class="btn" href="compte.html?ajout=logement">Ajouter mes critères</a></section>';
    }
    if (!estValide(m)) {
      var fini = m.profil && m.profil.etape === "en attente";
      return '<section class="lock glass"><span class="bubble">' + svg("cal", 20) + "</span><div><strong>" +
        (fini ? "Ton compte est en cours de validation" : "Termine ton inscription") + '</strong><span class="muted">' +
        (fini ? "Tu auras accès à toutes les annonces sous 24 h." : "Encore quelques infos : critères, dossier et parcours.") + "</span></div>" +
        '<a class="btn btn--ghost" href="compte.html">' + (fini ? "Mon compte" : "Continuer") + "</a></section>";
    }
    return "";
  }

  async function pageLogements(ctx) {
    ctx = ctx || await contexte();
    var m = ctx.m;
    $("#bandeau").innerHTML = m.session ? bandeau(m) : "";
    if (estValide(m)) return logementsComplets(m, ctx);
    return m.session ? logementsApercu() : logementsFlous();
  }
  /* Visiteur non inscrit (règles du 01/12 et du 04/12) : rien sur la ville ni le campus ; 3 annonces lisibles sans aucune localisation
     (RPC logements_visiteur : ni adresse, ni arrondissement, ni coordonnées), puis des annonces floutées et un message pour se connecter */
  function messageConnexionLogements(idTitre) {
    idTitre = idTitre || "flou-logements-titre";
    return '<section class="glass card flou-message" aria-labelledby="' + idTitre + '"><span class="bubble">' + svg("lock", 20) + "</span>" +
      '<h2 id="' + idTitre + '">Les logements se découvrent avec un compte</h2>' +
      '<p class="muted">Crée ton compte ou connecte-toi pour voir les annonces près de ton campus : photos, prix, adresse et disponibilités.</p><p class="flou-gratuit">' + ico("check") + PHRASE_GRATUIT + "</p>" +
      '<div class="pack__actions"><a class="btn" href="compte.html?depuis=annonce">Créer mon compte</a><a class="btn btn--ghost" href="compte.html#connexion">Me connecter</a></div></section>';
  }
  async function logementsFlous() {
    $(".toolbar").hidden = true;
    $(".map-wrap").hidden = true;
    var rq = $("#recherche"), zoneRq = rq && (rq.closest(".search") || rq.closest("label") || rq.parentNode);
    if (zoneRq) zoneRq.hidden = true;
    var r = await sb().rpc("logements_visiteur");
    var rows = r.data || [];
    var lisibles = rows.filter(function (l) { return l.lisible; }).slice(0, 3);
    /* Cartes floutées : chacune une photo différente (photos des vraies annonces non montrées au-dessus, puis les autres, puis les images du site) */
    var photos = rows.filter(function (l) { return !l.lisible; }).concat(lisibles).map(function (l) { return l.photo; })
      .filter(function (u, k, t) { return u && t.indexOf(u) === k; });
    if (photos.length < 2) photos = photos.concat([PHOTO_SECOURS, "assets/img/coloc.png"]);
    /* Annonces vitrine (15/12, décision de Loïc) : 3 annonces factices avec les photos des annonces vitrine,
       à 5, 15 et 30 minutes du campus que le visiteur choisit (adresses réelles de D.vitrine) */
    var liste = (await contexte()).liste.filter(function (x) { return x.statut === "validé"; });
    var choisi = store.get("campus_visiteur", null);
    function adresses(cp) { return cp ? (D.vitrine || {})[String(cp.id).slice(0, 8)] || null : null; }
    function carteVitrine(l, i, cp) {
      var a = adresses(cp), pas = (a && a[i]) || [[5, "à pied"], [15, "à pied"], [30, "en transports"]][i];
      var idf = cp && cp.lat > 48.5 && cp.lat < 49.2 && cp.lon > 1.9 && cp.lon < 2.7;
      var prix = idf ? Math.round(l.prix * 1.3 / 10) * 10 : l.prix;
      return '<a class="listing glass listing--visiteur" href="compte.html?depuis=annonce" data-annonce-visiteur data-vitrine="' + i + '">' +
        photoTag(l.photo || PHOTO_SECOURS, l.type || "Logement", ' width="400" height="150"') +
        '<div class="listing__body">' +
        '<div class="listing__row"><span class="listing__title">' + esc(l.type + " · " + surfaceTxt(l.surface)) + '</span><span class="price">' + euros(prix) + "<small> /mois CC</small></span></div>" +
        (a && pas[2] ? '<span class="listing__place">' + esc(pas[2] + " · " + pas[3]) + "</span>" : "") +
        '<span class="when">' + ico("target") + esc("À " + pas[0] + " min " + pas[1] + " de " + (cp ? campusCourt(cp) : "ton campus")) + "</span>" +
        tags((l.meuble == null ? [] : [[meubleTxt(l.meuble), false]]).concat([["Disponible", false]])) +
        '<span class="listing__locked">' + ico("lock") + "Adresse exacte et autres photos avec un compte</span></div></a>";
    }
    function campusChoisi() { return liste.filter(function (x) { return x.id === choisi; })[0] || null; }
    function optionsCampus() {
      var ecoles = [];
      liste.forEach(function (x) { var e = ecoleDe(x); if (ecoles.indexOf(e) === -1) ecoles.push(e); });
      ecoles.sort(function (a, b) { return rangEcole(a) - rangEcole(b) || a.localeCompare(b, "fr"); });
      return '<option value="">Choisis ton campus</option>' + ecoles.map(function (e) {
        return '<optgroup label="' + esc(e) + '">' + liste.filter(function (x) { return ecoleDe(x) === e; }).sort(function (a, b) { return a.nom.localeCompare(b.nom, "fr"); }).map(function (x) {
          return '<option value="' + esc(x.id) + '"' + (x.id === choisi ? " selected" : "") + ">" + esc(String(x.nom).split(" · ")[1] || x.nom) + "</option>";
        }).join("") + "</optgroup>";
      }).join("");
    }
    var visibles = lisibles.map(function (l, i) { return carteVitrine(l, i, campusChoisi()); });
    var choixCampus = lisibles.length ? '<label class="sort vitrine-campus">Ton campus <select id="campus-visiteur">' + optionsCampus() + "</select></label>" : "";
    var cartes = [];
    for (var i = 0; i < 7 - visibles.length; i++) {
      var ph = photos[i % photos.length];
      cartes.push('<div class="listing glass">' + photoTag(ph, "", ' width="400" height="150"') +
        '<div class="listing__body"><span class="flou-barre" style="width:' + (55 + (i * 7) % 30) + '%"></span><span class="flou-barre flou-barre--fine" style="width:' + (30 + (i * 11) % 25) + '%"></span>' +
        '<span class="flou-barre flou-barre--fine" style="width:45%"></span><span class="flou-barre flou-barre--fine" style="width:' + (60 + (i * 5) % 20) + '%"></span></div></div>');
    }
    if (choixCampus && !$("#campus-visiteur")) $("#liste").insertAdjacentHTML("beforebegin", choixCampus);
    $("#liste").innerHTML = visibles.join("") +
      '<div class="liste-floue"><div class="liste-floue__cartes" aria-hidden="true" inert>' + cartes.join("") + "</div>" + messageConnexionLogements() + "</div>";
    $("#nb-logements").textContent = visibles.length ? "Aperçu des annonces Hive" : "Annonces réservées aux comptes Hive";
    var selCampus = $("#campus-visiteur");
    if (selCampus) selCampus.addEventListener("change", function () {
      choisi = selCampus.value || null; store.set("campus_visiteur", choisi);
      lisibles.forEach(function (l, i) { var b = $('[data-vitrine="' + i + '"]'); if (b) b.outerHTML = carteVitrine(l, i, campusChoisi()); });
      track("vitrine_campus");
    });
    /* Un clic sur une annonce lisible ouvre le message « Créer mon compte / Me connecter » */
    var dlg = document.createElement("dialog");
    dlg.className = "dialog dialog--compte";
    dlg.innerHTML = '<div class="dialog__inner"><div class="dialog__head"><div></div><button type="button" class="icon-btn" data-fermer aria-label="Fermer">' + svg("close", 18) + "</button></div>" +
      messageConnexionLogements("flou-annonce-titre") + "</div>";
    document.body.appendChild(dlg);
    function fermer() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest("[data-fermer]")) fermer(); });
    $("#liste").addEventListener("click", function (e) {
      if (!e.target.closest("[data-annonce-visiteur]")) return;
      e.preventDefault();
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      track("annonce_visiteur");
    });
  }
  /* « Autour du campus » calculé depuis OpenStreetMap (Overpass), dans le navigateur de l'équipe à la validation d'un campus */
  async function autourOSM(lat, lon) {
    var a = "(around:", q = "[out:json][timeout:25];(" +
      "node" + a + "900," + lat + "," + lon + ")[highway=bus_stop];node" + a + "900," + lat + "," + lon + ")[railway=tram_stop];" +
      "node" + a + "1300," + lat + "," + lon + ")[station=subway];node" + a + "1300," + lat + "," + lon + ')[railway~"^(station|halt)$"];' +
      "nwr" + a + "2000," + lat + "," + lon + ")[amenity=library];nwr" + a + "600," + lat + "," + lon + ')[amenity~"^(cafe|fast_food|restaurant)$"];' +
      "nwr" + a + "2500," + lat + "," + lon + ")[shop=laundry];nwr" + a + "2000," + lat + "," + lon + ')[shop~"^(supermarket|convenience)$"];' +
      "nwr" + a + "2000," + lat + "," + lon + ")[amenity=pharmacy];);out center tags;";
    var r = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", body: "data=" + encodeURIComponent(q), headers: { "Content-Type": "application/x-www-form-urlencoded" } });
    if (!r.ok) throw new Error("Overpass " + r.status);
    var j = await r.json();
    function d(e) { var la = e.lat != null ? e.lat : (e.center ? e.center.lat : lat), lo = e.lon != null ? e.lon : (e.center ? e.center.lon : lon); return distanceM([lat, lon], [la, lo]); }
    function m(x) { return x >= 1000 ? String(Math.round(x / 100) / 10).replace(".", ",") + " km" : Math.max(10, Math.round(x / 10) * 10) + " m"; }
    var els = (j.elements || []).map(function (e) { return { d: d(e), t: e.tags || {} }; }).sort(function (x, y) { return x.d - y.d; });
    function f(p) { return els.filter(p); }
    function nom(e) { return e.t.name ? "« " + e.t.name + " » " : ""; }
    var out = [], tr = [];
    var metro = f(function (e) { return e.t.station === "subway"; }), tram = f(function (e) { return e.t.railway === "tram_stop"; });
    var gare = f(function (e) { return /^(station|halt)$/.test(e.t.railway || "") && e.t.station !== "subway" && e.t.subway !== "yes" && e.t.station !== "light_rail"; });
    var bus = f(function (e) { return e.t.highway === "bus_stop"; });
    if (metro[0]) tr.push("métro " + nom(metro[0]) + "à " + m(metro[0].d));
    if (tram[0]) tr.push("tram " + nom(tram[0]) + "à " + m(tram[0].d));
    if (gare[0]) tr.push("gare " + nom(gare[0]) + "à " + m(gare[0].d));
    if (bus[0]) {
      var arrets = bus.filter(function (b) { return b.t.name; }).map(function (b) { return b.t.name; }).filter(function (x, i, l) { return l.indexOf(x) === i; });
      tr.push("bus : arrêt " + nom(bus[0]) + "à " + m(bus[0].d) + (arrets.length > 1 ? " (" + arrets.length + " arrêts à moins de 900 m)" : ""));
    }
    if (tr.length) { var t0 = tr.join(" · "); out.push({ icone: "bus", titre: "Transports", texte: t0.charAt(0).toUpperCase() + t0.slice(1) }); }
    var bib = f(function (e) { return e.t.amenity === "library"; });
    if (bib[0]) out.push({ icone: "book", titre: "Bibliothèque", texte: (bib[0].t.name || "Une bibliothèque") + " à " + m(bib[0].d) });
    var resto = f(function (e) { return /^(cafe|fast_food|restaurant)$/.test(e.t.amenity || ""); });
    if (resto.length) { var pr = resto.filter(function (e) { return e.t.name; })[0]; out.push({ icone: "food", titre: "Se restaurer", texte: resto.length + (resto.length > 1 ? " cafés et restaurants" : " café ou restaurant") + " à moins de 600 m" + (pr ? ", le plus proche : " + pr.t.name + " à " + m(pr.d) : "") }); }
    var lav = f(function (e) { return e.t.shop === "laundry"; });
    if (lav[0]) out.push({ icone: "wash", titre: "Laverie", texte: (lav[0].t.name ? lav[0].t.name + " à " : "À ") + m(lav[0].d) + (lav[0].t.name ? "" : " du campus") });
    var co = f(function (e) { return /^(supermarket|convenience)$/.test(e.t.shop || "") && !!e.t.name; });
    if (co[0]) { var c2 = co.filter(function (x) { return x.t.name !== co[0].t.name; })[0]; out.push({ icone: "cart", titre: "Courses", texte: co[0].t.name + " à " + m(co[0].d) + (c2 ? ", " + c2.t.name + " à " + m(c2.d) : "") }); }
    var ph = f(function (e) { return e.t.amenity === "pharmacy"; });
    if (ph[0]) out.push({ icone: "cross", titre: "Santé", texte: "Pharmacie la plus proche à " + m(ph[0].d) + (ph.length > 1 ? ", " + ph.length + " pharmacies à moins de 2 km" : "") });
    return out;
  }
  /* Encart « Autour du campus » : infos utiles du campus de l'élève */
  function autourCampus(cp) {
    var box = $("#autour-campus");
    if (!box) return;
    var items = (cp && cp.autour) || [];
    if (!items.length) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = '<h2 id="autour-titre">Autour du campus</h2><p class="muted autour-campus__nom">' + esc(campusCourt(cp)) + "</p>" +
      '<div class="around">' + items.map(function (x) {
        return '<div class="around__item"><span class="bubble">' + svg(x.icone || "pin") + "</span><span><strong>" + esc(x.titre) + '</strong><span class="muted">' + esc(x.texte) + "</span></span></div>";
      }).join("") + "</div>" +
      '<p class="help">Données OpenStreetMap. Tu connais une bonne adresse ? <a href="mailto:' + esc(D.contact) + '">Dis-le à Hive</a>.</p>';
  }

  /* ---------- Page « Mon appartement » (sujet 6 du 04/12) : Autour du campus et « Je quitte mon logement », pour un compte connecté ---------- */
  async function pageAppartement(ctx) {
    ctx = ctx || await contexte();
    var m = ctx.m, root = $("#appartement"), box = $("#autour-campus");
    if (!m.session) {
      if (box) box.hidden = true;
      root.innerHTML = '<section class="glass card flou-message" aria-labelledby="appart-connexion"><span class="bubble">' + svg("lock", 20) + "</span>" +
        '<h2 id="appart-connexion">Ton appartement se gère avec un compte</h2>' +
        '<p class="muted">Connecte-toi pour voir les adresses utiles autour de ton campus et signaler ton départ de logement.</p>' +
        '<div class="pack__actions"><a class="btn" href="compte.html">Créer mon compte</a><a class="btn btn--ghost" href="compte.html#connexion">Me connecter</a></div></section>';
      return;
    }
    autourCampus(ctx.campusVu);
    var html = "";
    if (box && box.hidden) html += '<section class="glass card" id="autour-attente"><h2>Autour du campus</h2><p class="sub">' +
      (ctx.campusVu ? "Hive prépare les adresses utiles autour de " + esc(campusCourt(ctx.campusVu)) + " : transports, courses, laverie, santé."
        : 'Choisis ton campus dans <a href="compte.html">ton compte</a> pour voir les adresses utiles autour.') + "</p></section>";
    if (m.profil && m.profil.statut_compte !== "archivé") html += '<section class="glass card depart"><div><strong>Tu quittes ton logement ?</strong><span class="muted">Signale-le : Hive pourra le proposer à un étudiant qui cherche. Un vrai coup de main pour celui qui arrive.</span></div>' +
      '<button type="button" class="btn" data-depart>Je quitte mon logement</button></section>';
    root.innerHTML = html;
    brancherDepart(root);
  }
  /* Fenêtre « Je quitte mon logement » : envoie le logement dans logements_proposes (source « eleve ») */
  function brancherDepart(root) {
    var c = sb(), dlg = document.createElement("dialog");
    dlg.className = "dialog";
    document.body.appendChild(dlg);
    function fermer() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest("[data-fermer]")) fermer(); });
    function ouvrir(m) {
      var p = m.profil;
      dlg.innerHTML = '<form class="dialog__inner" id="form-depart" novalidate>' +
        '<div class="dialog__head"><div><div class="eyebrow">Je quitte mon logement</div><h2>Ton logement va se libérer</h2></div>' +
        '<button type="button" class="icon-btn" data-fermer aria-label="Fermer">' + svg("close", 18) + "</button></div>" +
        '<p class="sub">Hive pourra le proposer à un étudiant qui cherche : tu lui évites la galère d\'une recherche à distance.</p>' +
        '<div class="form-grid">' +
        champ("Date de départ *", '<input name="dispo_le" type="date" required' + futur() + '>') +
        champ("Ville *", '<input name="ville" required maxlength="80" placeholder="Ex. Lyon, Bordeaux, Paris">') +
        champ("Adresse ou quartier *", '<input name="adresse" required maxlength="200" placeholder="Ex. 12 rue de la République, centre-ville">') +
        champ("Type", sel("type", ["Studio", "T1", "T1 bis", "T2", "T3", "Chambre en colocation", "Résidence étudiante"], "", "Choisir")) +
        champ("Surface (m²)", '<input name="surface" type="number" min="1" max="500" step="0.1">') +
        champ("Loyer charges comprises (€/mois)", '<input name="loyer_cc" type="number" min="0" max="10000" step="1">') +
        champ("Meublé", sel("meuble", [["oui", "Oui"], ["non", "Non"]], "", "Choisir")) +
        "</div>" +
        champ("Contact du propriétaire ou de l'agence", '<input name="contact_proprio" maxlength="300" placeholder="Nom, téléphone ou email">') +
        '<label class="check-line check-line--light"><input type="checkbox" name="proprio_ok"><span>Mon propriétaire ou mon agence est d\'accord pour que Hive le contacte</span></label>' +
        champ("Un mot sur le logement", '<textarea name="message" maxlength="2000" placeholder="Ce qui est bien, ce qu\'il faut savoir"></textarea>') + zoneDictee() +
        '<label class="check-line check-line--light"><input type="checkbox" name="consentement" required><span>J\'accepte que Hive utilise ces informations pour proposer le logement à d\'autres étudiants (<a href="cgu.html#donnees" target="_blank" rel="noopener">données personnelles</a>).</span></label>' +
        '<p class="form-error" role="alert" id="depart-erreur"></p>' +
        '<div class="pack__actions"><button type="submit" class="btn">Envoyer</button><button type="button" class="btn btn--ghost" data-fermer>Annuler</button></div></form>';
      dlg.dataset.nom = ((p.prenom || "") + " " + (p.nom || "")).trim() || m.session.user.email;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    }
    root.addEventListener("click", async function (e) { if (e.target.closest("[data-depart]")) ouvrir(await moi()); });
    dlg.addEventListener("submit", async function (e) {
      e.preventDefault();
      var f = e.target, btn = f.querySelector('[type="submit"]');
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var m = await moi();
      var n = function (k) { return f[k].value ? Number(f[k].value) : null; };
      btn.disabled = true;
      var ins = await c.from("logements_proposes").insert({
        source: "eleve", user_id: m.profil.id, nom: dlg.dataset.nom, email: m.session.user.email, telephone: m.profil.telephone || null,
        dispo_le: f.dispo_le.value, ville: f.ville.value.trim(), adresse: f.adresse.value.trim(), type: f.type.value || null,
        surface: n("surface"), loyer_cc: n("loyer_cc"), meuble: f.meuble.value || null,
        contact_proprio: f.contact_proprio.value.trim() || null, proprio_ok: f.proprio_ok.checked,
        message: f.message.value.trim() || null, consentement: f.consentement.checked
      });
      btn.disabled = false;
      if (ins.error) { $("#depart-erreur").textContent = "L'envoi n'a pas marché. Vérifie les champs et réessaie."; return; }
      track("depart_signale");
      dlg.innerHTML = '<div class="dialog__inner dialog__done"><span class="bubble">' + svg("check", 22) + "</span><h2>Merci, c'est noté</h2>" +
        '<p class="sub">Hive revient vers toi avant ta date de départ pour organiser la suite.</p><button type="button" class="btn" data-fermer>Fermer</button></div>';
    });
  }
  /* Compatibilité d'une annonce avec les critères de l'élève : score et étiquettes */
  function compat(l, p, zone) {
    var score = 0, out = [], km = null;
    if (p.budget_max) {
      var ecart = l.prix - p.budget_max;
      if (ecart <= 0) { score += 40; out.push(["Dans ton budget", true, "check"]); }
      else { score += ecart <= 50 ? 20 : 0; out.push(["+" + euros(ecart) + " sur ton budget", false]); }
    }
    if (zone && zone.lat != null && l.lat) {
      km = distanceM([l.lat, l.lon], [zone.lat, zone.lon]);
      score += Math.max(0, 30 - km / 1000 * 3);
      out.push([kmTxt(km) + " de " + zone.court, false, "target"]);
    }
    if (p.surface_min) score += Number(l.surface) >= p.surface_min ? 15 : 0;
    if (p.meuble === "oui") score += l.meuble === true ? 10 : 0;
    else if (p.meuble === "non") score += l.meuble === false ? 10 : 0;
    else score += 5;
    if (p.date_entree && l.dispo_le && l.dispo_le <= p.date_entree) { score += 5; out.push(["Libre à ta date", false, "cal"]); }
    return { score: score, tags: out, km: km };
  }

  /* Visiteurs et comptes en attente : 3 annonces, infos limitées */
  async function logementsApercu() {
    $(".toolbar").hidden = true;
    $(".map-wrap").hidden = true;
    var r = await sb().rpc("logements_apercu");
    var list = r.data || [];
    $("#liste").innerHTML = list.length ? list.map(function (l) {
      return '<a class="listing glass listing--locked" href="compte.html?depuis=annonce">' +
        (l.photo ? photoTag(l.photo, l.type + " · " + l.arrondissement, ' width="400" height="150"') : '<img src="' + PHOTO_SECOURS + '" alt="">') +
        '<div class="listing__body">' +
        '<div class="listing__row"><span class="listing__title">' + esc(l.type + " · " + surfaceTxt(l.surface)) + '</span><span class="price">' + euros(l.prix) + "<small> /mois CC</small></span></div>" +
        '<span class="listing__place">' + esc(l.arrondissement) + "</span>" +
        '<span class="listing__locked">' + ico("lock") + "Adresse et autres photos après validation</span>" +
        '<span class="when">' + ico("cal") + esc(dispoTxt(l)) + "</span>" +
        tags([[meubleTxt(l.meuble), false], ["Toutes charges comprises", false]]) + "</div></a>";
    }).join("") : '<p class="empty glass">Pas encore d\'annonce près de ' + esc(CTX && CTX.campus ? campusCourt(CTX.campus) : "ton campus") + " : Hive cherche pour toi et te prévient dès qu'un logement correspond.</p>";
    $("#nb-logements").textContent = "Aperçu : " + list.length + (list.length > 1 ? " annonces" : " annonce");
  }

  /* Comptes validés : toutes les annonces, propositions, carte */
  async function logementsComplets(m, ctx) {
    var cp = ctx.campusVu;
    var c = sb();
    var res = await Promise.all([
      c.from("logements").select("*").order("prix"),
      c.from("propositions").select("*").eq("user_id", m.profil.id).order("created_at", { ascending: false }),
      c.from("candidatures").select("logement_id, type, statut").eq("user_id", m.profil.id)
    ]);
    var all = res[0].data || [], props = res[1].data || [], cands = res[2].data || [];
    var byId = {};
    all.forEach(function (l) { byId[l.id] = l; });
    var p = m.profil;
    var state = { tab: "dispo", filters: {}, q: "", tri: "pertinence", loin: false };
    var zone = zoneRecherche(p, cp);
    var TESTS = {
      budget: function (l) { return p.budget_max ? l.prix <= p.budget_max : true; },
      surface: function (l) { return p.surface_min ? Number(l.surface) >= p.surface_min : true; },
      meuble: function (l) { return l.meuble === true; },
      visale: function (l) { return l.visale === true; }
    };
    $("#filtres").innerHTML =
      (p.budget_max ? '<button type="button" class="chip" data-filter="budget" aria-pressed="false">Mon budget : ' + euros(p.budget_max) + "</button>" : "") +
      (p.surface_min ? '<button type="button" class="chip" data-filter="surface" aria-pressed="false">' + p.surface_min + " m² et plus</button>" : "") +
      '<button type="button" class="chip" data-filter="meuble" aria-pressed="false">Meublé</button>' +
      (all.some(TESTS.visale) ? '<button type="button" class="chip" data-filter="visale" aria-pressed="false">Visale acceptée</button>' : "");
    var C = {};
    function calculerCompat() { zone = zoneRecherche(p, cp); all.forEach(function (l) { C[l.id] = compat(l, p, zone); }); }
    calculerCompat();
    function dansZone(l) { return !zone || C[l.id].km == null || C[l.id].km <= zone.rayon * 1000; }
    /* Au-delà de 60 km de la zone, une annonce n'est pas montrée du tout (autre ville) */
    function dansRegion(l) { return !zone || C[l.id].km == null || C[l.id].km <= LOIN_MAX_KM * 1000; }

    /* Zone de recherche : bandeau, modification et carte */
    if (!$("#zone-barre")) $(".toolbar").insertAdjacentHTML("beforebegin", '<section class="zone-barre glass" id="zone-barre" aria-live="polite"></section>');
    if (veutLogement(p) && p.statut_recherche !== "logé" && !$("[data-quand]")) { $("#zone-barre").insertAdjacentHTML("afterend", '<section class="quand glass" data-quand hidden></section>'); poserQuand(p, false); }
    function renderZone() {
      $("#zone-barre").innerHTML = zone
        ? '<span class="bubble">' + svg("target", 18) + '</span><span class="zone-barre__texte">Recherche autour de <strong>' + esc(zone.label) + "</strong> · <strong>" + zone.rayon + " km</strong> maximum</span>" +
          '<button type="button" class="btn btn--ghost btn--sm" data-zone-modifier>Modifier la zone</button>'
        : '<span class="zone-barre__texte">Indique où chercher pour voir les distances.</span><button type="button" class="btn btn--ghost btn--sm" data-zone-modifier>Choisir une zone</button>';
    }
    var dlgZ = document.createElement("dialog");
    dlgZ.className = "dialog";
    document.body.appendChild(dlgZ);
    function fermerZ() { if (dlgZ.close) dlgZ.close(); else dlgZ.removeAttribute("open"); }
    $("#zone-barre").addEventListener("click", function (e) {
      if (!e.target.closest("[data-zone-modifier]")) return;
      dlgZ.innerHTML = '<form class="dialog__inner" id="form-zone" novalidate><div class="dialog__head"><div><div class="eyebrow">Recherche de logement</div><h2>Où chercher ?</h2></div>' +
        '<button type="button" class="icon-btn" data-fermer aria-label="Fermer">' + svg("close", 18) + "</button></div>" + formZone(p, cp) +
        '<p class="form-error" role="alert" id="zone-erreur"></p><div class="pack__actions"><button type="submit" class="btn">Enregistrer</button><button type="button" class="btn btn--ghost" data-fermer>Annuler</button></div></form>';
      brancherZone(dlgZ.querySelector("form"), p);
      if (dlgZ.showModal) dlgZ.showModal(); else dlgZ.setAttribute("open", "");
    });
    dlgZ.addEventListener("click", function (e) { if (e.target === dlgZ || e.target.closest("[data-fermer]")) fermerZ(); });
    dlgZ.addEventListener("submit", async function (e) {
      e.preventDefault();
      var f = e.target, d = lireZone(f);
      if (d._erreur) { $("#zone-erreur").textContent = d._erreur; return; }
      var u = await c.from("profils").update(d).eq("id", p.id);
      if (u.error) { $("#zone-erreur").textContent = "Ça n'a pas marché : " + u.error.message; return; }
      Object.assign(p, d);
      calculerCompat(); renderZone(); state.loin = false; render(); fermerZ();
      toast("Zone mise à jour : " + zone.rayon + " km autour de " + zone.court + ".");
      track("zone_" + d.zone_type);
    });
    renderZone();
    var TRIS = {
      pertinence: function (a, b) { return (C[b.id].score - C[a.id].score) || (a.prix - b.prix); },
      prix: function (a, b) { return a.prix - b.prix; },
      trajet: function (a, b) { return (C[a.id].km == null ? 1e9 : C[a.id].km) - (C[b.id].km == null ? 1e9 : C[b.id].km); }
    };
    var opt = $('#tri [value="trajet"]');
    if (opt) opt.textContent = "Distance à ta zone";

    /* Propositions de Hive : réponse oui ou non */
    function renderProps() {
      var list = props.filter(function (x) { return byId[x.logement_id]; });
      $("#propositions").hidden = !list.length;
      if (!list.length) return;
      $("#propositions").innerHTML = '<div class="section-head"><h2>Propositions de Hive pour toi</h2><span class="muted">Réponds oui ou non : un oui envoie ta candidature</span></div>' +
        '<div class="props">' + list.map(function (x) {
          var l = byId[x.logement_id];
          return '<article class="prop glass">' + (l.photos && l.photos[0] ? photoTag(l.photos[0], "") : "") +
            '<div class="prop__body"><a href="logement.html?id=' + esc(l.id) + '" class="listing__title">' + esc(l.titre) + "</a>" +
            '<span class="muted">' + esc(l.arrondissement + " · " + euros(l.prix) + " CC /mois") + "</span>" +
            (x.note ? '<p class="quote">« ' + esc(x.note) + " »</p>" : "") +
            (x.reponse ? '<span class="tag tag--fill">' + (x.reponse === "oui" ? ico("check") + "Tu as dit oui : candidature envoyée" : "Tu as dit non") + "</span>"
              : '<div class="pack__actions"><button type="button" class="btn btn--sm" data-reponse="oui" data-prop="' + x.id + '">Oui</button><button type="button" class="btn btn--ghost btn--sm" data-reponse="non" data-prop="' + x.id + '">Non</button></div>') +
            "</div></article>";
        }).join("") + "</div>";
    }
    $("#propositions").addEventListener("click", async function (e) {
      var b = e.target.closest("[data-reponse]");
      if (!b) return;
      var rep = b.getAttribute("data-reponse"), id = b.getAttribute("data-prop");
      b.disabled = true;
      var u = await c.from("propositions").update({ reponse: rep }).eq("id", id);
      if (u.error) { toast("La réponse n'est pas partie. Réessaie."); b.disabled = false; return; }
      props.forEach(function (x) { if (x.id === id) x.reponse = rep; });
      track(rep === "oui" ? "proposition_oui" : "proposition_non");
      renderProps();
      toast(rep === "oui" ? "Candidature envoyée. Hive revient vers toi rapidement." : "C'est noté, Hive te proposera autre chose.");
    });

    function matches(l) {
      for (var k in state.filters) if (state.filters[k] && !TESTS[k](l)) return false;
      var txt = l.titre + " " + l.arrondissement + " " + (l.quartier || "") + " " + (l.accroche || "");
      return !state.q || norm(txt).indexOf(norm(state.q)) !== -1;
    }
    function card(l) {
      var deja = cands.filter(function (x) { return x.logement_id === l.id && x.type === "candidature"; })[0];
      return '<a class="listing glass" href="logement.html?id=' + esc(l.id) + '">' +
        (l.photos && l.photos[0] ? photoTag(l.photos[0], "", ' width="400" height="150"') : '<img src="' + PHOTO_SECOURS + '" alt="">') +
        '<div class="listing__body">' +
        '<div class="listing__row"><span class="listing__title">' + esc(l.titre) + '</span><span class="price">' + euros(l.prix) + "<small> /mois CC</small></span></div>" +
        '<span class="listing__place">' + esc(l.arrondissement + (l.quartier ? " · " + l.quartier : "")) + "</span>" +
        (C[l.id].tags.length ? '<div class="compat">' + C[l.id].tags.map(function (t) { return '<span class="compat__tag' + (t[1] ? " is-ok" : "") + '">' + (t[2] ? ico(t[2]) : "") + esc(t[0]) + "</span>"; }).join("") + "</div>" : "") +
        (l.nb_avis ? '<span class="rating">' + stars(l.note) + fr(l.note) + ' <span class="muted">· ' + esc(avisTxt(l.nb_avis)) + "</span></span>" : '<span class="rating"><span class="muted">Pas encore d\'avis d\'étudiant</span></span>') +
        (bientot(l) ? '<span class="when">' + ico("cal") + esc(dispoTxt(l)) + "</span>" : "") +
        '<p class="listing__pitch">' + esc(l.accroche || "") + "</p>" +
        tags(tagsDe(l).concat(deja ? [["Candidature " + deja.statut, true, "check"]] : [])) + "</div></a>";
    }
    var map = null, layer = null;
    function render() {
      var visible = all.filter(matches).filter(dansRegion);
      ["dispo", "bientot"].forEach(function (s) {
        $('[data-count="' + s + '"]').textContent = visible.filter(function (l) { return (s === "bientot") === bientot(l) && (state.loin || dansZone(l)); }).length;
      });
      var onglet = visible.filter(function (l) { return (state.tab === "bientot") === bientot(l); });
      var loin = onglet.filter(function (l) { return !dansZone(l); });
      var list = (state.loin ? onglet : onglet.filter(dansZone)).sort(TRIS[state.tri]);
      $("#nb-logements").textContent = list.length + (list.length > 1 ? " logements" : " logement") + (zone && !state.loin ? " à moins de " + zone.rayon + " km" : "");
      var filtre = state.q || Object.keys(state.filters).some(function (k) { return state.filters[k]; });
      var plusLoin = loin.length ? '<p class="plus-loin">' + (state.loin
        ? loin.length + (loin.length > 1 ? " logements sont" : " logement est") + " au-delà de " + zone.rayon + " km. <button type=\"button\" class=\"link-btn link-btn--dark\" data-loin>Ne montrer que ma zone</button>"
        : loin.length + (loin.length > 1 ? " autres logements, plus loin" : " autre logement, plus loin") + " que " + zone.rayon + " km. <button type=\"button\" class=\"link-btn link-btn--dark\" data-loin>Les afficher</button>") + "</p>" : "";
      $("#liste").innerHTML = (list.length ? list.map(card).join("") : (filtre
        ? '<p class="empty glass">Aucun logement ne correspond. <button type="button" class="btn btn--ghost" data-reset>Tout afficher</button></p>'
        : '<p class="empty glass">' + (state.tab === "bientot" ? "Aucun logement ne se libère bientôt dans ta zone pour l'instant." : "Aucun logement disponible dans ta zone pour l'instant." + (zone ? " Hive cherche autour de " + esc(zone.court) + " et te prévient dès qu'un logement correspond." : "")) + "</p>")) + plusLoin;
      if (window.L) {
        var pts = list.filter(function (l) { return l.lat && l.lon; }).map(function (l) {
          return { lat: l.lat, lon: l.lon, label: euros(l.prix), prixNum: l.prix, title: l.titre, href: "logement.html?id=" + l.id };
        }).concat(cp && cp.lat ? [{ lat: cp.lat, lon: cp.lon, label: campusCourt(cp), cls: "osm-pin--campus" }] : [])
          .concat(zone && zone.type !== "campus" ? [{ lat: zone.lat, lon: zone.lon, label: zone.type === "stage" ? "Ton stage" : "Ta zone", cls: "osm-pin--campus" }] : []);
        if (map) map.remove();
        map = carte($("#carte-osm"), pts, { regrouper: true });
        if (map && zone) {
          var cercle = window.L.circle([zone.lat, zone.lon], { radius: zone.rayon * 1000, color: "#322C26", weight: 1, fillOpacity: 0.04, interactive: false }).addTo(map);
          if (!list.length || zone.type !== "campus") map.fitBounds(cercle.getBounds(), { padding: [10, 10] });
        }
      }
    }

    renderProps();
    $$("#onglets [data-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.tab = b.getAttribute("data-tab");
        $$("#onglets [data-tab]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        render();
      });
    });
    $("#filtres").addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter]");
      if (!b) return;
      var k = b.getAttribute("data-filter");
      state.filters[k] = !state.filters[k];
      b.setAttribute("aria-pressed", String(state.filters[k]));
      render();
    });
    $("#tri").addEventListener("change", function (e) { state.tri = e.target.value; render(); });
    $("#recherche").addEventListener("input", function (e) { state.q = e.target.value.trim(); render(); });
    $("#liste").addEventListener("click", function (e) {
      if (!e.target.closest("[data-loin]")) return;
      state.loin = !state.loin;
      render();
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest("[data-reset]")) return;
      state.filters = {}; state.q = "";
      $("#recherche").value = "";
      $$("#filtres [data-filter]").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      render();
    });
    render();
  }

  /* ---------- Photos en grand ---------- */
  function attrPhoto(i) { return ' data-photo="' + i + '" tabindex="0" role="button" aria-label="Agrandir la photo ' + (i + 1) + '"'; }
  function brancherPhotos(root, photos, titre) {
    if (!photos.length) return;
    var dlg = document.createElement("dialog"), i = 0, x0 = null;
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Photos : " + titre);
    dlg.innerHTML = '<button type="button" class="lightbox__btn lightbox__close" data-lb-fermer aria-label="Fermer">' + svg("close", 22) + "</button>" +
      (photos.length > 1 ? '<button type="button" class="lightbox__btn lightbox__prev" data-lb="-1" aria-label="Photo précédente">' + svg("back", 24) + "</button>" +
        '<button type="button" class="lightbox__btn lightbox__next" data-lb="1" aria-label="Photo suivante">' + svg("back", 24) + "</button>" : "") +
      '<figure class="lightbox__fig"><img alt="" referrerpolicy="no-referrer"><figcaption class="lightbox__compte"></figcaption></figure>';
    document.body.appendChild(dlg);
    var img = dlg.querySelector("img"), cpt = dlg.querySelector(".lightbox__compte");
    function voir(k) {
      i = (k + photos.length) % photos.length;
      img.src = photos[i]; img.alt = "Photo " + (i + 1) + " : " + titre;
      img.onerror = function () { img.onerror = null; img.src = PHOTO_SECOURS; };
      cpt.textContent = photos.length > 1 ? (i + 1) + " / " + photos.length : "";
    }
    function ouvrir(k) { voir(k); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); track("photo_agrandie"); }
    function fermer() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
    root.addEventListener("click", function (e) { var t = e.target.closest("[data-photo]"); if (t) ouvrir(Number(t.getAttribute("data-photo")) || 0); });
    root.addEventListener("keydown", function (e) {
      var t = e.target.closest("[data-photo]");
      if (t && t.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); ouvrir(Number(t.getAttribute("data-photo")) || 0); }
    });
    dlg.addEventListener("click", function (e) {
      if (e.target.closest("[data-lb-fermer]") || e.target === dlg || e.target.classList.contains("lightbox__fig")) { fermer(); return; }
      var n = e.target.closest("[data-lb]");
      if (n) voir(i + Number(n.getAttribute("data-lb")));
    });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") voir(i - 1);
      if (e.key === "ArrowRight") voir(i + 1);
    });
    dlg.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40 && photos.length > 1) voir(i + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- Trajet perso : deux points, à pied, à vélo ou en voiture (OpenStreetMap) ---------- */
  var MODES_TRAJET = { pied: ["foot-walking", "routed-foot", "à pied"], velo: ["cycling-regular", "routed-bike", "à vélo"], voiture: ["driving-car", "routed-car", "en voiture, sans trafic"] };
  var ORS_DISPO = true;
  /* Itinéraire entre deux points {lat, lon} : OpenRouteService (fonction Supabase « itineraire », clé côté serveur),
     avec repli sur le routeur OpenStreetMap si la clé n'est pas encore posée ou si le service ne répond pas. */
  async function itineraire(mode, a, b) {
    var c = sb();
    if (c && ORS_DISPO) {
      try {
        var r = await c.functions.invoke("itineraire", { body: { profil: MODES_TRAJET[mode][0], depart: [a.lon, a.lat], arrivee: [b.lon, b.lat] } });
        if (!r.error && r.data && r.data.duree != null) return { duree: r.data.duree, distance: r.data.distance, geometrie: r.data.geometrie, source: "ors" };
        var st = r.error && r.error.context && r.error.context.status;
        if (st === 503 || st === 401 || st === 404) ORS_DISPO = false;
      } catch (e) { /* repli plus bas */ }
    }
    var rr = await fetch("https://routing.openstreetmap.de/" + MODES_TRAJET[mode][1] + "/route/v1/driving/" + a.lon + "," + a.lat + ";" + b.lon + "," + b.lat + "?overview=full&geometries=geojson");
    var j = await rr.json(), route = j.routes && j.routes[0];
    if (!route) throw new Error("pas de trajet");
    return { duree: route.duration, distance: route.distance, geometrie: route.geometry, source: "osm" };
  }
  /* Suggestions d'adresses : Géoplateforme de l'IGN (Base Adresse Nationale et points d'intérêt), libre et sans clé */
  var GEO = "https://data.geopf.fr/geocodage/";
  function communeLocale(code) {
    if (!code) return "";
    if (/^132(0[1-9]|1[0-6])$/.test(code)) return "13055";
    if (/^751(0[1-9]|1\d|20)$/.test(code)) return "75056";
    if (/^6938[1-9]$/.test(code)) return "69123";
    return code;
  }
  async function geoJson(url) {
    var r = await fetch(url);
    if (!r.ok) throw new Error("geo " + r.status);
    return r.json();
  }
  function suggestionDe(f) {
    var p = f.properties || {}, c = f.geometry && f.geometry.coordinates;
    if (!c || c.length < 2) return null;
    var dernier = function (x) { return Array.isArray(x) ? x[x.length - 1] : x; };
    if (p._type === "poi") {
      var nom = p.toponym || (Array.isArray(p.name) ? p.name[0] : p.name), ville = dernier(p.city);
      if (!nom) return null;
      return { lat: c[1], lon: c[0], nom: nom + (ville ? ", " + ville : ""), titre: nom, detail: [ville, Array.isArray(p.category) ? p.category[0] : p.category].filter(Boolean).join(" · "), score: p.score || 0 };
    }
    if (!p.label) return null;
    return { lat: c[1], lon: c[0], nom: p.label, titre: p.name || p.label, detail: [p.postcode, p.city].filter(Boolean).join(" "), score: p.score || 0 };
  }
  function texteRecherche(t) {
    return t.replace(/\bste\b\.?/gi, "sainte").replace(/\bst\b\.?/gi, "saint").replace(/\bbd\b\.?/gi, "boulevard").replace(/\bav\b\.?/gi, "avenue").replace(/\bpl\b\.?/gi, "place");
  }
  async function suggestionsAdresse(txt, zone) {
    var q = encodeURIComponent(texteRecherche(txt)), base = GEO + "search?autocomplete=1&q=" + q;
    var proche = zone && zone.lat ? "&lat=" + zone.lat.toFixed(4) + "&lon=" + zone.lon.toFixed(4) : "";
    var commune = zone && zone.commune;
    var req = [
      commune ? geoJson(base + "&limit=5&citycode=" + commune) : Promise.resolve(null),
      geoJson(base + "&limit=3&index=poi" + (commune ? "&citycode=" + commune : proche)),
      geoJson(base + "&limit=5" + proche)
    ];
    var res = await Promise.allSettled(req);
    if (res.every(function (r) { return r.status === "rejected" || !r.value; })) throw new Error("geocodage indisponible");
    var lots = res.map(function (r) {
      return r.status === "fulfilled" && r.value && r.value.features ? r.value.features.map(suggestionDe).filter(Boolean) : [];
    });
    var vus = {}, out = [];
    function ajouter(liste, max) {
      liste.forEach(function (x) {
        var k = x.nom.toLowerCase();
        if (vus[k] || out.length >= max) return;
        vus[k] = 1; out.push(x);
      });
    }
    // D'abord la ville du logement (adresses et lieux, par pertinence), puis le reste de la France
    ajouter(lots[0].concat(lots[1]).sort(function (a, b) { return b.score - a.score; }), 5);
    ajouter(lots[2], 7);
    return out;
  }

  /* Champ d'adresse libre avec liste déroulante (lieu de stage, zone de recherche) */
  var ADR_N = 0;
  function champAdresseLibre(name, label, valeur, placeholder, sombre) {
    var id = "adr-" + name + "-" + (++ADR_N);
    return '<div class="' + (sombre ? "field" : "field-l") + ' champ-adresse"><label for="' + id + '">' + label + "</label>" +
      '<div class="adresse"><input id="' + id + '" name="' + name + '" maxlength="200" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="' + id + '-liste"' +
      (valeur ? ' value="' + esc(valeur) + '"' : "") + (placeholder ? ' placeholder="' + esc(placeholder) + '"' : "") + ">" +
      '<ul class="adresse__liste" id="' + id + '-liste" role="listbox" aria-label="Adresses proposées" hidden></ul></div></div>';
  }
  function brancherAdresseLibre(input, zone, onChoix) {
    if (!input) return;
    var ul = input.parentNode.querySelector(".adresse__liste"), items = [], actif = -1, seq = 0, minuteur = null;
    var bloc = input.closest(".card, .dark, .dialog__inner, section");
    function fermer() { clearTimeout(minuteur); seq++; ul.hidden = true; ul.innerHTML = ""; items = []; actif = -1; input.setAttribute("aria-expanded", "false"); if (bloc) bloc.classList.remove("au-dessus"); }
    function afficher(list, msg) {
      items = list; actif = -1;
      if (!list.length && !msg) { fermer(); return; }
      ul.innerHTML = list.map(function (x, i) { return '<li role="option" data-i="' + i + '"><strong>' + esc(x.titre) + "</strong>" + (x.detail ? '<span class="muted">' + esc(x.detail) + "</span>" : "") + "</li>"; }).join("") +
        (msg ? '<li class="adresse__info" aria-disabled="true">' + esc(msg) + "</li>" : "");
      ul.hidden = false; input.setAttribute("aria-expanded", "true");
      if (bloc) bloc.classList.add("au-dessus");
    }
    function choisir(i) {
      var x = items[i];
      if (!x) return;
      input.value = x.nom; input.dataset.lat = x.lat; input.dataset.lon = x.lon;
      fermer();
      if (onChoix) onChoix(x);
    }
    input.addEventListener("input", function () {
      delete input.dataset.lat; delete input.dataset.lon;
      clearTimeout(minuteur);
      var n = ++seq;
      minuteur = setTimeout(async function () {
        var t = input.value.trim();
        if (t.length < 3) { fermer(); return; }
        try {
          var l = await suggestionsAdresse(t, zone || null);
          if (n !== seq) return;
          afficher(l, l.length ? "" : "Aucune adresse trouvée : ajoute la ville.");
        } catch (e) { if (n === seq) afficher([], "Suggestions indisponibles pour le moment."); }
      }, 250);
    });
    input.addEventListener("keydown", function (e) {
      if (ul.hidden) return;
      var lis = ul.querySelectorAll("[role=option]");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!lis.length) return;
        actif = (actif + (e.key === "ArrowDown" ? 1 : -1) + lis.length) % lis.length;
        lis.forEach(function (li, j) { li.classList.toggle("is-actif", j === actif); li.setAttribute("aria-selected", String(j === actif)); });
      } else if (e.key === "Enter" && items.length) { e.preventDefault(); choisir(actif >= 0 ? actif : 0); }
      else if (e.key === "Escape") { e.preventDefault(); fermer(); }
    });
    input.addEventListener("blur", function () { setTimeout(function () { if (document.activeElement !== input) fermer(); }, 150); });
    ul.addEventListener("mousedown", function (e) { e.preventDefault(); });
    ul.addEventListener("click", function (e) { var li = e.target.closest("[data-i]"); if (li) choisir(Number(li.getAttribute("data-i"))); else fermer(); });
  }

  /* Zone de recherche de logement : le campus par défaut, le lieu de stage, ou un autre endroit ; avec une distance maximale */
  var RAYONS = [3, 5, 8, 12, 15, 20, 30], RAYON_DEFAUT = 12, LOIN_MAX_KM = 60;
  /* Zone (15/12) : le stage signé d'abord, tant que son début n'est pas passé ; sinon le campus. « Un autre endroit » choisi à la main reste. */
  function stageAVenir(p) { return !!(p && p.stage_lat != null && p.stage_debut && p.stage_debut >= aujourdhui()); }
  /* Quand chercher (15/12) : les logements sont annoncés environ 1 mois avant de se libérer.
     Seuils réglables dans la table reglages (recherche_tot_jours, recherche_rouge_jours), 90 et 45 jours par défaut. */
  var SEUILS = { tot: 90, rouge: 45 }, seuilsLus = null;
  function lireSeuils() {
    if (!seuilsLus) seuilsLus = (async function () {
      try {
        var c = sb(); if (!c) return SEUILS;
        var r = await c.from("reglages").select("cle, nombre").in("cle", ["recherche_tot_jours", "recherche_rouge_jours"]);
        (r.data || []).forEach(function (x) { if (x.nombre > 0) SEUILS[x.cle === "recherche_tot_jours" ? "tot" : "rouge"] = x.nombre; });
      } catch (e) { /* seuils par défaut */ }
      return SEUILS;
    })();
    return seuilsLus;
  }
  function dateRecherche(p) { return (p && (p.date_entree || (stageAVenir(p) ? p.stage_debut : null))) || null; }
  function moinsJours(iso, n) { var d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() - n); return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }); }
  function joursAvant(iso) { return Math.round((new Date(iso + "T12:00:00") - new Date(aujourdhui() + "T12:00:00")) / 864e5); }
  function quandChercher(p, s, surCompte) {
    var d = dateRecherche(p), bouton = function (txt) { return surCompte ? '<button type="button" class="btn btn--ghost btn--sm" data-completer="criteres">' + txt + "</button>" : '<a class="btn btn--ghost btn--sm" href="compte.html">' + txt + "</a>"; };
    if (!d) return '<span class="bubble">' + svg("cal", 18) + '</span><div class="quand__texte"><strong>Quand chercher ?</strong><span>Indique ta date d\'entrée : Hive te dira quand les logements pour ta date seront annoncés.</span></div>' + bouton("Indiquer ma date");
    var j = joursAvant(d), t, cls;
    if (j < 0) { cls = "rouge"; t = "<strong>Ta date d'entrée est passée</strong><span>Mets-la à jour pour voir les logements libres à ta nouvelle date.</span>"; return '<span class="bubble">' + svg("cal", 18) + '</span><div class="quand__texte">' + t + "</div>" + bouton("Changer ma date"); }
    if (j > s.tot) { cls = "tot"; t = "<strong>C'est encore tôt</strong><span>Les logements sont annoncés environ 1 mois avant de se libérer. D'ici là, complète ton dossier (DossierFacile) et prévois ton garant. Ta recherche devient utile à partir du " + esc(moinsJours(d, s.tot)) + ".</span>"; }
    else if (j > s.rouge) { cls = "bientot"; t = "<strong>Ça commence</strong><span>Les premiers logements libérés par d'autres élèves arrivent. Les annonces seront nombreuses à partir du " + esc(moinsJours(d, s.rouge)) + ".</span>"; }
    else { cls = "maintenant"; t = "<strong>C'est le moment</strong><span>Les offres pour ta date sont là. Réponds vite, ton dossier doit être complet.</span>"; }
    return '<span class="bubble">' + svg("cal", 18) + '</span><div class="quand__texte quand--' + cls + '">' + t + "</div>";
  }
  /* Statut de recherche (19/12, mini-CRM de l'Espace Hive) : calculé depuis la date d'entrée, sauf Logé / Perdu posés par l'équipe */
  var STATUTS_SUIVI = [["attente", "En attente"], ["reprise", "Reprise de contact"], ["rouge", "Période rouge"], ["depassee", "Date dépassée"], ["sans_date", "Sans date d'entrée"], ["loge", "Logé"], ["perdu", "Perdu"]];
  function statutSuivi(p, s) {
    s = s || SEUILS;
    if (p.suivi_statut === "logé") return "loge";
    if (p.suivi_statut === "perdu") return "perdu";
    if (!veutLogement(p) || p.statut_compte === "archivé" || (p.statut_recherche && p.statut_recherche !== "je recherche")) return null;
    var d = dateRecherche(p);
    if (!d) return "sans_date";
    var j = joursAvant(d);
    return j < 0 ? "depassee" : (j <= s.rouge ? "rouge" : (j <= s.tot ? "reprise" : "attente"));
  }
  function poserQuand(p, surCompte) {
    lireSeuils().then(function (s) { $$("[data-quand]").forEach(function (el) { el.innerHTML = quandChercher(p, s, surCompte); el.hidden = false; }); });
  }
  function zoneRecherche(p, cp) {
    var r = (p && p.zone_rayon_km) || RAYON_DEFAUT;
    if (p && p.zone_type === "stage" && stageAVenir(p)) return { type: "stage", lat: p.stage_lat, lon: p.stage_lon, rayon: r, court: "ton stage", label: "ton lieu de stage" + (p.stage_lieu ? " · " + p.stage_lieu : "") };
    if (p && p.zone_type === "autre" && p.zone_lat != null) {
      var court = String(p.zone_label || "").replace(/\s\d{5}.*$/, "").replace(/,.*$/, "") || "ta zone";
      return { type: "autre", lat: p.zone_lat, lon: p.zone_lon, rayon: r, court: court, label: p.zone_label || "l'endroit choisi" };
    }
    if (cp && cp.lat) return { type: "campus", lat: cp.lat, lon: cp.lon, rayon: r, court: campusCourt(cp), label: campusCourt(cp) };
    return null;
  }
  function formZone(p, cp) {
    var t = p.zone_type || "campus", aStage = stageAVenir(p);
    if (t === "stage" && !aStage) t = "campus";
    return '<fieldset class="choices zone-choix"><legend>Où chercher ton logement ?</legend>' +
      '<label class="choice"><input type="radio" name="zone_type" value="campus"' + (t === "campus" ? " checked" : "") + "><span>Près de mon campus" + (cp ? " · " + esc(campusCourt(cp)) : "") + "</span></label>" +
      '<label class="choice' + (aStage ? "" : " is-off") + '"><input type="radio" name="zone_type" value="stage"' + (t === "stage" ? " checked" : "") + (aStage ? "" : " disabled") + "><span>Près de mon lieu de stage" + (aStage ? " · " + esc(p.stage_lieu || "") : " (ajoute ton stage signé dans Mon parcours)") + "</span></label>" +
      '<label class="choice"><input type="radio" name="zone_type" value="autre"' + (t === "autre" ? " checked" : "") + "><span>Un autre endroit</span></label>" +
      "</fieldset>" +
      '<div data-zone-autre' + (t === "autre" ? "" : " hidden") + ">" + champAdresseLibre("zone_adresse", "Adresse ou ville *", t === "autre" ? p.zone_label : "", cp && villeDe(cp) ? "Ex. une adresse ou un quartier de " + villeDe(cp) : "Ex. une adresse, un quartier ou une ville") + "</div>" +
      champ("Distance maximale", sel("zone_rayon_km", RAYONS.map(function (k) { return [String(k), k + " km"]; }), String(p.zone_rayon_km || RAYON_DEFAUT))) +
      '<p class="help">Hive te montre d\'abord les logements à moins de cette distance. Les autres restent visibles en un clic.</p>';
  }
  function lireZone(f) {
    var t = (f.querySelector('[name="zone_type"]:checked') || {}).value || "campus", out = { zone_type: t, zone_rayon_km: Number(f.zone_rayon_km.value) || RAYON_DEFAUT };
    if (t === "autre") {
      var a = f.zone_adresse;
      if (!a.dataset.lat) { out._erreur = "Choisis l'adresse ou la ville dans la liste proposée."; return out; }
      out.zone_label = a.value.trim(); out.zone_lat = Number(a.dataset.lat); out.zone_lon = Number(a.dataset.lon);
    }
    return out;
  }
  function brancherZone(f, p) {
    if (!f || !f.zone_rayon_km) return;
    var adr = f.zone_adresse;
    if (adr && p && p.zone_type === "autre" && p.zone_lat != null) { adr.dataset.lat = p.zone_lat; adr.dataset.lon = p.zone_lon; }
    brancherAdresseLibre(adr, null);
    f.addEventListener("change", function (e) {
      if (e.target.name !== "zone_type") return;
      var z = f.querySelector("[data-zone-autre]");
      if (z) { z.hidden = e.target.value !== "autre"; f.zone_adresse.required = e.target.value === "autre"; if (e.target.value === "autre") f.zone_adresse.focus(); }
    });
  }

  function creditTrajet(src) { return src === "ors" ? '<span class="credit">Itinéraire : <a href="https://openrouteservice.org/" target="_blank" rel="noopener">openrouteservice</a>, données OpenStreetMap</span>' : '<span class="credit">Itinéraire : OpenStreetMap</span>'; }
  function champAdresse(k, label, attrs) {
    var id = "trajet-" + k;
    return '<div class="field-l champ-adresse"><label for="' + id + '">' + label + '</label><div class="adresse">' +
      '<input id="' + id + '" name="' + k + '" maxlength="200" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="' + id + '-liste" ' + attrs + ">" +
      '<ul class="adresse__liste" id="' + id + '-liste" role="listbox" aria-label="Adresses proposées" hidden></ul></div></div>';
  }
  function trajetHtml() {
    return '<form class="trajet" data-trajet novalidate>' +
      '<h3 class="mini">Tester un trajet</h3>' +
      '<p class="help">Tape une adresse et choisis-la dans la liste, ou clique sur la carte.</p>' +
      '<div class="form-grid">' +
      champAdresse("depart", "Départ", 'value="Ce logement"') +
      champAdresse("arrivee", "Arrivée", 'placeholder="Ex. ton stage, ton école, une adresse"') +
      "</div>" +
      '<div class="trajet__actions"><div class="pills" role="radiogroup" aria-label="Mode">' +
      [["pied", "À pied"], ["velo", "Vélo"], ["voiture", "Voiture"]].map(function (o, k) {
        return '<label class="pill-check"><input type="radio" name="mode" value="' + o[0] + '"' + (k === 0 ? " checked" : "") + "><span>" + o[1] + "</span></label>";
      }).join("") + "</div>" +
      '<button type="submit" class="btn btn--sm">Calculer</button></div>' +
      '<p class="trajet__res" aria-live="polite"></p></form>';
  }
  function brancherTrajet(map, l, cp, ref) {
    var f = $("[data-trajet]");
    if (!f || !window.L) return;
    var res = f.querySelector(".trajet__res"), cible = "arrivee", ligne = null, calcule = false;
    var LOGEMENT = { lat: l.lat, lon: l.lon, nom: "Ce logement", titre: "Ce logement", detail: l.arrondissement || "Point de départ par défaut" };
    var raccourcis = [LOGEMENT];
    if (ref && ref.lat && !(cp && cp.lat === ref.lat && cp.lon === ref.lon)) raccourcis.push({ lat: ref.lat, lon: ref.lon, nom: ref.nom, titre: ref.nom, detail: "Ta zone de recherche" });
    if (cp && cp.lat) raccourcis.push({ lat: cp.lat, lon: cp.lon, nom: campusCourt(cp), titre: campusCourt(cp), detail: "Ton campus" });
    var pts = { depart: LOGEMENT, arrivee: null }, marques = {};
    var zone = { lat: l.lat, lon: l.lon, commune: "" };
    geoJson(GEO + "reverse?limit=1&index=address&lat=" + l.lat + "&lon=" + l.lon).then(function (j) {
      var p = j && j.features && j.features[0] && j.features[0].properties;
      if (p) zone.commune = communeLocale(p.citycode);
    }).catch(function () { /* suggestions autour du logement sans filtre de ville */ });

    function aide() { f.querySelector(".help").textContent = "Tape une adresse et choisis-la dans la liste, ou clique sur la carte pour placer " + (cible === "depart" ? "le départ." : "l'arrivée."); }
    function marquer(k) {
      if (marques[k]) { map.removeLayer(marques[k]); marques[k] = null; }
      if (!pts[k] || pts[k] === LOGEMENT) return;
      var icon = window.L.divIcon({ className: "osm-pin osm-pin--trajet", html: "<span>" + (k === "depart" ? "Départ" : "Arrivée") + "</span>", iconSize: null });
      marques[k] = window.L.marker([pts[k].lat, pts[k].lon], { icon: icon }).addTo(map);
    }
    function nettoyer() { if (ligne) { map.removeLayer(ligne); ligne = null; } res.textContent = ""; calcule = false; }

    /* Liste déroulante sous chaque champ ; la carte qui la contient passe au-dessus des blocs suivants */
    var listes = {}, bloc = f.closest(".card") || f.parentElement;
    function dessus() { bloc.classList.toggle("au-dessus", !!f.querySelector(".adresse__liste:not([hidden])")); }
    ["depart", "arrivee"].forEach(function (k) {
      var input = f[k], ul = f.querySelector("#trajet-" + k + "-liste"), st = { items: [], actif: -1, seq: 0, minuteur: null };
      listes[k] = st;
      function fermer() { clearTimeout(st.minuteur); st.seq++; ul.hidden = true; ul.innerHTML = ""; st.items = []; st.actif = -1; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); dessus(); }
      function afficher(items, message) {
        st.items = items; st.actif = -1;
        if (!items.length && !message) { fermer(); return; }
        ul.innerHTML = items.map(function (x, i) {
          return '<li role="option" id="trajet-' + k + "-opt-" + i + '" data-i="' + i + '" aria-selected="false"><strong>' + esc(x.titre) + "</strong>" + (x.detail ? '<span class="muted">' + esc(x.detail) + "</span>" : "") + "</li>";
        }).join("") + (message ? '<li class="adresse__info" aria-disabled="true">' + esc(message) + "</li>" : "");
        ul.hidden = false; input.setAttribute("aria-expanded", "true"); dessus();
      }
      function activer(i) {
        var lis = ul.querySelectorAll("[role=option]");
        if (!lis.length) return;
        st.actif = (i + lis.length) % lis.length;
        lis.forEach(function (li, j) { li.classList.toggle("is-actif", j === st.actif); li.setAttribute("aria-selected", j === st.actif ? "true" : "false"); });
        input.setAttribute("aria-activedescendant", lis[st.actif].id);
        lis[st.actif].scrollIntoView({ block: "nearest" });
      }
      st.choisir = function (i) {
        var x = st.items[i];
        if (!x) return;
        pts[k] = x; input.value = x.nom; fermer(); marquer(k); nettoyer();
        if (k === "depart") { cible = "arrivee"; aide(); if (!pts.arrivee) { f.arrivee.focus(); return; } }
        if (pts.depart && pts.arrivee) calculer();
      };
      function raccourcisPour() { return raccourcis.filter(function (x) { return x !== pts[k === "depart" ? "arrivee" : "depart"]; }); }
      async function chercherListe() {
        var txt = input.value.trim(), n = ++st.seq;
        if (txt.length < 3) { if (!txt) afficher(raccourcisPour()); else fermer(); return; }
        try {
          var items = await suggestionsAdresse(txt, zone);
          if (n !== st.seq || document.activeElement !== input) return;
          afficher(items, items.length ? "" : "Aucune adresse trouvée. Ajoute la ville ou clique sur la carte.");
        } catch (err) {
          if (n === st.seq) afficher([], "Suggestions indisponibles. Tape l'adresse complète puis Calculer.");
        }
      }
      input.addEventListener("input", function () {
        pts[k] = null; marquer(k); nettoyer();
        clearTimeout(st.minuteur); st.minuteur = setTimeout(chercherListe, 250);
      });
      input.addEventListener("focus", function () {
        cible = k; aide();
        if (input.value === "Ce logement" || !input.value.trim()) { input.select(); afficher(raccourcisPour()); }
      });
      input.addEventListener("blur", function () { setTimeout(function () { if (document.activeElement !== input) fermer(); }, 150); });
      input.addEventListener("keydown", function (e) {
        if (ul.hidden) { if (e.key === "ArrowDown") { e.preventDefault(); chercherListe(); } return; }
        if (e.key === "ArrowDown") { e.preventDefault(); activer(st.actif + 1); }
        else if (e.key === "ArrowUp") { e.preventDefault(); activer(st.actif - 1); }
        else if (e.key === "Enter" && st.items.length) { e.preventDefault(); st.choisir(st.actif >= 0 ? st.actif : 0); }
        else if (e.key === "Escape") { e.preventDefault(); fermer(); }
      });
      ul.addEventListener("mousedown", function (e) { e.preventDefault(); });
      ul.addEventListener("click", function (e) {
        var li = e.target.closest("[data-i]");
        if (li) st.choisir(Number(li.getAttribute("data-i"))); else fermer();
      });
      st.fermer = fermer;
    });

    map.on("click", async function (e) {
      var k = cible, p = { lat: e.latlng.lat, lon: e.latlng.lng, nom: "Point sur la carte" };
      listes[k].fermer();
      pts[k] = p; f[k].value = p.nom; marquer(k); nettoyer();
      if (k === "depart") { cible = "arrivee"; aide(); }
      try {
        var r = await fetch("https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=17&accept-language=fr&lat=" + p.lat + "&lon=" + p.lon);
        var j = await r.json(), a = j.address || {};
        var nom = [a.house_number, a.road].filter(Boolean).join(" ") || j.name || "";
        if (nom && pts[k] === p) { p.nom = nom; f[k].value = nom; }
      } catch (err) { /* on garde « Point sur la carte » */ }
      if (pts.depart && pts.arrivee) calculer();
    });
    async function chercher(txt) {
      try {
        var s = await suggestionsAdresse(txt, zone);
        if (s.length) return s[0];
      } catch (err) { /* repli OpenStreetMap */ }
      var r = await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=fr&accept-language=fr&q=" + encodeURIComponent(txt));
      var j = await r.json();
      return j && j[0] ? { lat: Number(j[0].lat), lon: Number(j[0].lon), nom: txt } : null;
    }
    async function calculer() {
      var btn = f.querySelector('[type="submit"]'), mode = (f.querySelector('[name="mode"]:checked') || {}).value || "pied";
      nettoyer();
      for (var k of ["depart", "arrivee"]) {
        var txt = f[k].value.trim();
        if (!pts[k] && txt.toLowerCase() === "ce logement") pts[k] = LOGEMENT;
        if (!pts[k]) {
          if (!txt) { res.textContent = k === "depart" ? "Indique un point de départ." : "Indique où tu veux aller : une adresse ou un clic sur la carte."; f[k].focus(); return; }
          btn.disabled = true; btn.textContent = "Recherche…";
          try { pts[k] = await chercher(txt); } catch (err) { pts[k] = null; }
          btn.disabled = false; btn.textContent = "Calculer";
          if (!pts[k]) { res.textContent = "Adresse introuvable : « " + txt + " ». Choisis une adresse dans la liste ou clique sur la carte."; f[k].focus(); return; }
          f[k].value = pts[k].nom;
          marquer(k);
        }
      }
      btn.disabled = true; btn.textContent = "Calcul…";
      try {
        var a = pts.depart, b = pts.arrivee;
        var route = await itineraire(mode, a, b);
        ligne = window.L.geoJSON(route.geometrie, { style: { color: "#3B2F27", weight: 5, opacity: 0.85 } }).addTo(map);
        map.fitBounds(ligne.getBounds(), { padding: [30, 30], maxZoom: 16 });
        var min = Math.max(1, Math.round(route.duree / 60)), km = route.distance;
        var gm = "https://www.google.com/maps/dir/?api=1&travelmode=transit&origin=" + a.lat.toFixed(5) + "," + a.lon.toFixed(5) + "&destination=" + b.lat.toFixed(5) + "," + b.lon.toFixed(5);
        res.innerHTML = "<strong>" + esc(minutesTxt(min) + " " + MODES_TRAJET[mode][2]) + "</strong> · " +
          esc(km >= 1000 ? String((km / 1000).toFixed(1)).replace(".", ",") + " km" : Math.round(km) + " m") +
          ' · <a href="' + gm + '" target="_blank" rel="noopener">Voir en transports en commun</a>' + creditTrajet(route.source);
        calcule = true;
        track("trajet_perso");
      } catch (err) {
        res.textContent = "Le calcul n'a pas marché. Réessaie dans un instant.";
      }
      btn.disabled = false; btn.textContent = "Calculer";
    }
    f.addEventListener("submit", function (e) { e.preventDefault(); listes.depart.fermer(); listes.arrivee.fermer(); calculer(); });
    f.querySelectorAll('[name="mode"]').forEach(function (r) {
      r.addEventListener("change", function () { if (calcule || (pts.depart && pts.arrivee)) calculer(); });
    });
  }

  /* Temps réels logement → campus : vélo et voiture (OpenStreetMap), transports en commun via Google Maps */
  async function tempsCampus(l, cp) {
    var el = $("[data-trajet-campus] .muted");
    if (!el || !cp || !cp.lat || !l.lat) return;
    var cle = "trajet3." + l.id + "." + (cp.id || "defaut"), memo = store.get(cle, null);
    var gm = "https://www.google.com/maps/dir/?api=1&travelmode=transit&origin=" + l.lat + "," + l.lon + "&destination=" + cp.lat + "," + cp.lon;
    function afficher(t) {
      el.innerHTML = esc(kmTxt(distanceM([l.lat, l.lon], [cp.lat, cp.lon]))) +
        (t.velo ? " · " + esc(minutesTxt(t.velo)) + " à vélo" : "") + (t.voiture ? " · " + esc(minutesTxt(t.voiture)) + " en voiture (sans trafic)" : "") +
        ' · <a href="' + gm + '" target="_blank" rel="noopener">en transports en commun</a>';
    }
    if (memo) { afficher(memo); return; }
    var sources = [];
    async function duree(mode) {
      try { var r = await itineraire(mode, { lat: l.lat, lon: l.lon }, { lat: cp.lat, lon: cp.lon }); sources.push(r.source); return Math.max(1, Math.round(r.duree / 60)); }
      catch (e) { return null; }
    }
    var res = await Promise.all([duree("velo"), duree("voiture")]);
    var t = { velo: res[0], voiture: res[1] };
    if (t.velo && t.voiture && sources.every(function (x) { return x === "ors"; })) store.set(cle, t);
    afficher(t);
  }

  /* ---------- Fiche logement ---------- */
  async function pageLogement(ctx) {
    ctx = ctx || await contexte();
    var cp = ctx.campusVu;
    var id = new URLSearchParams(window.location.search).get("id");
    var root = $("#fiche");
    var m = ctx.m;
    /* Point de référence de la fiche (15/12) : la zone de recherche choisie (campus, lieu de stage ou autre endroit), pas toujours le campus */
    var zr = zoneRecherche(m.profil, cp);
    var ref = zr ? { id: zr.type === "campus" ? (cp && cp.id) : zr.type + "-" + zr.lat + "," + zr.lon, lat: zr.lat, lon: zr.lon,
      nom: zr.type === "campus" ? campusCourt(cp) : (zr.type === "stage" ? "Ton lieu de stage" : zr.court) } : null;
    var c = sb();
    if (!m.session) {
      root.innerHTML = '<a class="back glass" href="index.html">' + ico("back") + "Logements</a>" + messageConnexionLogements();
      return;
    }
    if (!estValide(m)) {
      var ap = ((await c.rpc("logements_apercu")).data || []).filter(function (x) { return x.id === id; })[0];
      root.innerHTML = '<a class="back glass" href="index.html">' + ico("back") + "Logements</a>" +
        (ap && ap.photo ? '<div class="photo-une">' + photoTag(ap.photo, ap.type + " · " + ap.arrondissement, attrPhoto(0)) + "</div>" : "") +
        (ap ? '<header class="stack"><div><div class="eyebrow">' + esc(ap.arrondissement) + "</div><h1>" + esc(ap.type + " · " + surfaceTxt(ap.surface)) + "</h1></div>" +
          '<div class="meta"><span>' + ico("cal") + esc(dispoTxt(ap)) + "</span><span>" + esc(euros(ap.prix) + " par mois, charges comprises") + "</span><span>" + esc(meubleTxt(ap.meuble)) + "</span></div></header>" : "") +
        bandeau(m);
      if (ap && ap.photo) brancherPhotos(root, [ap.photo], ap.type + " · " + ap.arrondissement);
      return;
    }
    var r = await c.from("logements").select("*").eq("id", id).maybeSingle();
    var l = r.data;
    if (!l) {
      root.innerHTML = '<p class="empty glass">Ce logement n\'existe pas ou n\'est plus en ligne. <a href="index.html">Voir les logements</a></p>';
      return;
    }
    document.title = l.titre + " · Hive";
    var res = await Promise.all([
      c.from("candidatures").select("type, statut").eq("logement_id", l.id).eq("user_id", (m.profil || {}).id || "aucun"),
      c.from("propositions").select("*").eq("logement_id", l.id).eq("user_id", (m.profil || {}).id || "aucun").maybeSingle()
    ]);
    var cands = res[0].data || [], prop = res[1].data;

    function section(titre, corps) { return '<section class="glass card"><h2>' + titre + "</h2>" + corps + "</section>"; }
    function factsHtml(list) {
      return '<div class="facts">' + list.map(function (f) { return '<div class="fact"><span>' + esc(f[0]) + "</span><b>" + esc(f[1]) + "</b></div>"; }).join("") + "</div>";
    }
    var autour = (l.autour || []).filter(function (a) { return a.nom; });
    var aroundHtml = '<div class="around around--2">' +
      (ref && ref.lat && l.lat ? '<div class="around__item" data-trajet-campus><span class="bubble">' + svg("target") + "</span><span><strong>" + esc(ref.nom) + '</strong><span class="muted">' + esc(kmTxt(distanceM([l.lat, l.lon], [ref.lat, ref.lon]))) + " · calcul du trajet…</span></span></div>"
        : "") +
      autour.map(function (a) {
        var k = AUTOUR[a.type] || ["pin", a.type];
        return '<div class="around__item"><span class="bubble">' + svg(k[0]) + "</span><span><strong>" + esc(k[1]) + '</strong><span class="muted">' +
          esc(a.nom + " · " + (a.minutes ? minutesTxt(a.minutes) + " à pied" : "") + (a.metres ? " (" + (a.metres >= 1000 ? String((a.metres / 1000).toFixed(1)).replace(".", ",") + " km" : a.metres + " m") + ")" : "")) + "</span></span></div>";
      }).join("") + "</div>" + (l.lat ? '<div class="mini-map" id="carte-fiche"></div>' + trajetHtml() : "");

    var photos = l.photos || [];
    var gallery = photos.length ? photos.slice(0, 3).map(function (src, i) { return photoTag(src, "Photo " + (i + 1) + " : " + l.titre, attrPhoto(i)); }).join("") : '<img src="' + PHOTO_SECOURS + '" alt="">';
    var extra = photos.length > 1 ? '<button type="button" class="btn btn--ghost btn--sm photos-btn" data-photo="0">' + ico("plus") + "Voir les " + photos.length + " photos</button>" : "";

    var head = '<header class="stack"><div><div class="eyebrow">' + esc(l.agence ? "Annonce " + l.agence : "Particulier") + "</div><h1>" + esc(l.titre) + "</h1></div>" +
      '<div class="meta"><span>' + ico("pin") + esc(l.arrondissement + (l.quartier ? " · " + l.quartier : "")) + "</span>" +
      (ref && ref.lat && l.lat ? "<span>" + ico("target") + esc(kmTxt(distanceM([l.lat, l.lon], [ref.lat, ref.lon])) + " de " + (zr.type === "stage" ? "ton lieu de stage" : ref.nom)) + "</span>" : "") +
      (l.nb_avis ? '<span class="rating">' + stars(l.note) + fr(l.note) + ' <span class="muted">· ' + esc(avisTxt(l.nb_avis)) + "</span></span>" : "<span>" + ico("info") + "Pas encore d'avis d'étudiant</span>") +
      "</div>" + tags(tagsDe(l).concat(l.dpe && l.dpe !== "En cours" ? [["DPE " + l.dpe, false]] : [])) + "</header>";

    var costs = [["Loyer, toutes charges comprises", euros(l.prix) + " /mois"]];
    if (l.charges != null) costs.push(["dont provision sur charges", euros(l.charges) + " /mois"]);
    if (l.honoraires != null) costs.push(["Honoraires d'agence (part locataire)", euros(l.honoraires)]);
    if (l.edl != null) costs.push(["État des lieux (part locataire)", euros(l.edl)]);
    if (l.depot != null) costs.push(["Dépôt de garantie", euros(l.depot)]);
    var main =
      section("Ce que tu paies", '<dl class="costs">' + costs.map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" +
        '<p class="sub">Garantie Visale : ' + (l.visale === true ? "acceptée" : (l.visale === false ? "non acceptée" : "à confirmer avec " + (l.agence || "le propriétaire"))) + ". " +
        (l.honoraires != null ? "Honoraires et état des lieux sont payés à la signature du bail." : "") + "</p>") +
      section("Autour du logement", aroundHtml) +
      section("Le logement", (l.accroche ? '<p class="sub">' + esc(l.accroche) + "</p>" : "") + factsHtml([
        ["Surface", surfaceTxt(l.surface)], ["Pièces", String(l.pieces || "")], ["Étage", l.etage || "À confirmer"], ["Exposition", l.exposition || "À confirmer"],
        ["Meublé", l.meuble === true ? "Oui" : (l.meuble === false ? "Non" : "À confirmer")], ["Bail", l.bail || "À confirmer"],
        ["Classe énergie (DPE)", l.dpe || "À confirmer"], ["Gaz à effet de serre (GES)", l.ges || "À confirmer"], ["Coût énergie estimé", l.energie || "Non communiqué"]
      ])) +
      (l.equipements && l.equipements.length ? section("Équipements", tags(l.equipements.map(function (e) { return [e, false]; }))) : "") +
      '<section class="glass card"><div class="section-head"><h2>Avis d\'étudiants</h2></div>' +
      '<p class="sub">Pas encore d\'avis sur ce logement. Les élèves qui y habiteront pourront le noter après leur séjour.</p></section>';

    function etat(type) { return cands.filter(function (x) { return x.type === type; })[0]; }
    function bookingHtml() {
      var cand = etat("candidature"), vis = etat("visite");
      return '<div class="booking glass">' +
        '<div class="booking__price"><b>' + euros(l.prix) + '</b><span class="muted">par mois, toutes charges comprises</span></div>' +
        "<ul><li>" + ico("cal") + esc(dispoTxt(l)) + "</li>" + (l.depot != null ? "<li>" + ico("lock") + esc("Dépôt de garantie : " + euros(l.depot)) + "</li>" : "") +
        (l.agence ? "<li>" + ico("shield") + esc("Annonce " + l.agence + (l.ref ? ", réf. " + l.ref : "")) + "</li>" : "") + "</ul>" +
        (prop && !prop.reponse ? '<div class="prop-inline"><strong>Hive te propose ce logement</strong>' + (prop.note ? '<span class="muted">' + esc(prop.note) + "</span>" : "") +
          '<div class="pack__actions"><button type="button" class="btn btn--sm" data-reponse="oui">Oui</button><button type="button" class="btn btn--ghost btn--sm" data-reponse="non">Non</button></div></div>' : "") +
        (cand ? '<button type="button" class="btn btn--full is-sent" disabled>' + ico("check") + "Candidature " + esc(cand.statut) + "</button>"
          : '<button type="button" class="btn btn--full" data-postuler>Postuler</button>') +
        (vis ? '<button type="button" class="btn btn--ghost btn--full is-sent" disabled>' + ico("check") + "Visite : " + esc(vis.statut) + "</button>"
          : (VISITES ? '<button type="button" class="btn btn--ghost btn--full" data-visite>Demander une visite</button>' : "")) +
        '<p class="sub" style="text-align:center">Ton dossier part avec ta candidature. Rien à payer à Hive.</p>' +
        "</div>";
    }

    root.innerHTML =
      '<a class="back glass" href="index.html">' + ico("back") + "Logements</a>" +
      '<div class="gallery">' + gallery + "</div>" + extra + head +
      '<div class="cols cols--stretch"><div class="cols__main">' + main + '</div><aside class="cols__side" id="booking">' + bookingHtml() + "</aside></div>";

    var carteFiche = null;
    if (l.lat && window.L) {
      /* Zone de recherche sur la mini-carte (15/12), si elle est assez proche pour garder une carte lisible */
      var refProche = ref && ref.lat && distanceM([l.lat, l.lon], [ref.lat, ref.lon]) <= 25000;
      carteFiche = carte($("#carte-fiche"), [{ lat: l.lat, lon: l.lon, label: euros(l.prix), title: l.titre }].concat(autour.filter(function (a) { return a.lat; }).map(function (a) {
        return { lat: a.lat, lon: a.lon, label: (AUTOUR[a.type] || ["", a.type])[1], cls: "osm-pin--poi", title: a.nom };
      })).concat(refProche ? [{ lat: ref.lat, lon: ref.lon, label: ref.nom, cls: "osm-pin--campus", title: ref.nom }] : []), { maxZoom: 16 });
    }
    brancherPhotos(root, photos, l.titre);
    if (carteFiche) brancherTrajet(carteFiche, l, cp, ref);
    tempsCampus(l, ref);

    /* Postuler, demander une visite, répondre à une proposition */
    var dlg = document.createElement("dialog");
    dlg.className = "dialog";
    document.body.appendChild(dlg);
    function fermer() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
    function ouvrir(type) {
      dlg.innerHTML = '<form class="dialog__inner" id="form-demande">' +
        '<div class="dialog__head"><div><div class="eyebrow">' + esc(l.titre) + "</div><h2>" + (type === "candidature" ? "Postuler pour ce logement" : "Demander une visite") + "</h2></div>" +
        '<button type="button" class="icon-btn" data-fermer aria-label="Fermer">' + svg("close", 18) + "</button></div>" +
        (type === "candidature"
          ? '<p class="sub">Hive envoie ton dossier ' + (m.profil.dossier_lien ? "(lien DossierFacile) " : "") + "et tes critères " + esc(l.agence ? "à " + l.agence : "au propriétaire") + ".</p>" +
            (dossierIncomplet(m.profil) ? '<p class="alerte-ligne">' + ico("info") + '<span>Ton dossier n\'est pas complet : les agences étudient d\'abord les dossiers complets. <a href="compte.html">Compléter mon dossier</a></span></p>' : "")
          : '<label class="field-l">Tes disponibilités *<textarea name="disponibilites" required maxlength="500" placeholder="Ex. mardi après 18 h, samedi matin, ou en visio"></textarea></label>' + zoneDictee()) +
        '<label class="field-l">Message (facultatif)<textarea name="message" maxlength="2000" placeholder="' + (type === "candidature" ? "Ton stage, tes dates, ce qui te plaît dans ce logement" : "Une question sur le logement ?") + '"></textarea></label>' + zoneDictee() +
        '<p class="form-error" role="alert" id="demande-erreur"></p>' +
        '<div class="pack__actions"><button type="submit" class="btn">' + (type === "candidature" ? "Envoyer ma candidature" : "Envoyer ma demande") + '</button><button type="button" class="btn btn--ghost" data-fermer>Annuler</button></div></form>';
      dlg.dataset.type = type;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    }
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest("[data-fermer]")) fermer(); });
    dlg.addEventListener("submit", async function (e) {
      e.preventDefault();
      var f = e.target, type = dlg.dataset.type, btn = f.querySelector('[type="submit"]');
      if (!f.checkValidity()) { f.reportValidity(); return; }
      btn.disabled = true; btn.textContent = "Envoi…";
      var data = { logement_id: l.id, type: type, message: f.message.value.trim() || null };
      if (f.disponibilites) data.disponibilites = f.disponibilites.value.trim();
      var ins = await c.from("candidatures").insert(data);
      if (ins.error && ins.error.code !== "23505") {
        btn.disabled = false; btn.textContent = "Réessayer";
        $("#demande-erreur").textContent = "L'envoi n'a pas marché. Vérifie ta connexion et réessaie.";
        return;
      }
      cands.push({ type: type, statut: "envoyée" });
      track(type === "candidature" ? "postuler" : "demande_visite");
      $("#booking").innerHTML = bookingHtml();
      dlg.innerHTML = '<div class="dialog__inner dialog__done"><span class="bubble">' + svg("check", 22) + "</span>" +
        "<h2>" + (type === "candidature" ? "Candidature envoyée" : "Demande de visite envoyée") + "</h2>" +
        '<p class="sub">C\'est noté : Hive revient vers toi par email à ' + esc(m.session.user.email) + ".</p>" +
        '<button type="button" class="btn" data-fermer>Fermer</button></div>';
    });
    $("#booking").addEventListener("click", async function (e) {
      if (e.target.closest("[data-postuler]")) ouvrir("candidature");
      if (e.target.closest("[data-visite]")) ouvrir("visite");
      var rep = e.target.closest("[data-reponse]");
      if (rep && prop) {
        var v = rep.getAttribute("data-reponse");
        var u = await c.from("propositions").update({ reponse: v }).eq("id", prop.id);
        if (u.error) { toast("La réponse n'est pas partie. Réessaie."); return; }
        prop.reponse = v;
        if (v === "oui" && !etat("candidature")) cands.push({ type: "candidature", statut: "envoyée" });
        track(v === "oui" ? "proposition_oui" : "proposition_non");
        $("#booking").innerHTML = bookingHtml();
        toast(v === "oui" ? "Candidature envoyée. Hive revient vers toi rapidement." : "C'est noté, Hive te proposera autre chose.");
      }
    });
  }

  /* ---------- Compte élève : inscription, critères, dossier, parcours, attente, mon espace ---------- */
  var MOTIFS = [["logement", "Je cherche un logement", "Annonces vérifiées, dossier, candidature"], ["parcours", "Je prépare mon parcours", "Stages, formations, premier emploi"], ["les deux", "Les deux", "Logement et parcours, au même endroit"]];
  /* ---------- Métiers : base théorique (carriere.js) ; seule la track M&A est fonctionnelle ---------- */
  var CARR = D.carriere || { familles: [], groupes: [], ecoles: {}, alias: {} };
  var POSTES = {}, POSTE_PAR_LIBELLE = {};
  CARR.familles.forEach(function (fa) {
    fa.postes.forEach(function (x) {
      var po = { id: x[0], libelle: x[1], moments: String(x[2]).split(",").map(function (v) { return v.trim(); }), voies: x[3] || null, famille: fa };
      POSTES[po.id] = po;
      POSTE_PAR_LIBELLE[norm(po.libelle)] = po;
    });
  });
  function metierRenseigne(m) { return !!(m && String(m).trim() && m !== "Autre"); }
  function posteDe(metier) {
    if (!metierRenseigne(metier)) return null;
    var a = CARR.alias && CARR.alias[metier];
    return (a && POSTES[a]) || POSTES[metier] || POSTE_PAR_LIBELLE[norm(metier)] || null;
  }
  var STATUTS_POSTE = { complet: ["Parcours complet", "Complet"], relu: ["Parcours relu par des professionnels", "Relu"], theorique: ["Parcours en cours de construction", "En construction"] };
  function statutPoste(po) { return po ? ((CARR.statuts && CARR.statuts[po.id]) || (po.famille.fonctionnel ? "complet" : "theorique")) : null; }
  function motsEcole(t) { return " " + norm(t || "").replace(/[^a-z0-9]+/g, " ").trim() + " "; }
  /* Règle du 30/11 : une école susceptible d'appartenir à un groupe y est classée */
  function groupeEcole(cp) {
    var n = motsEcole(cp && cp.nom);
    for (var i = 0; i < CARR.groupes.length; i++) {
      var g = CARR.groupes[i][0];
      if ((CARR.ecoles[g] || []).some(function (k) { return n.indexOf(motsEcole(k)) !== -1; })) return g;
    }
    return CARR.groupeDefaut || "top20";
  }
  /* Livre conseillé → lien Amazon (lien partenaire, recherche par titre) */
  function lienAmazon(titre) {
    /* 1. Lien direct du livre (data.js, amazonLivres) : titre exact, ou titre qui commence par un titre connu */
    var A = D.amazonLivres || {}, nt = norm(String(titre)), cle = A[titre] ? titre : Object.keys(A).map(function (k) { return [k, norm(k.split(" (")[0]).trim()]; })
      .filter(function (x) { return x[1].length > 5 && nt.indexOf(x[1]) === 0; }).sort(function (a, b) { return b[1].length - a[1].length; }).map(function (x) { return x[0]; })[0];
    if (cle) return /^https?:/.test(A[cle]) ? A[cle] : "https://www.amazon.fr/dp/" + A[cle] + (D.amazonTag ? "?tag=" + D.amazonTag : "");
    var known =(D.catalogue || []).filter(function (c) { return c.lien && norm(c.titre).indexOf(norm(String(titre).split("(")[0]).trim().slice(0, 20)) !== -1; })[0];
    if (known) return known.lien;
    return "https://www.amazon.fr/s?k=" + encodeURIComponent(String(titre).replace(/[()]/g, " ").replace(/\s+/g, " ").trim()) + "&i=stripbooks" + (D.amazonTag ? "&tag=" + D.amazonTag : "");
  }
  function aLivre(titre, cls) {
    return '<a class="' + (cls || "lien-livre") + '" href="' + esc(lienAmazon(titre)) + '" target="_blank" rel="sponsored nofollow noopener" data-clic="livre">' + esc(titre) + "</a>";
  }
  /* Site officiel d'une formation ou d'un événement (data.js, liensSites) ; sans site connu, le titre seul */
  function lienSite(titre) {
    var nt = norm(String(titre || "")), x = (D.liensSites || []).filter(function (k) { return nt.indexOf(k[0]) !== -1; })[0];
    return x ? x[1] : null;
  }
  function aSite(titre, type) {
    var u = lienSite(titre);
    return u ? '<a class="lien-site" href="' + esc(u) + '" target="_blank" rel="noopener" data-clic="' + type + '" data-clic-libelle="' + esc(titre) + '">' + esc(titre) + "</a>" : esc(titre);
  }
  var PHRASE_GRATUIT = "Hive est entièrement gratuit pour les étudiants.";
  function ecoleDuCampus(cp) {
    var n = motsEcole(cp && cp.nom);
    if (n.indexOf(" dauphine ") !== -1) return CARR.universites[0];
    var e = (CARR.ecolesListe || []).filter(function (x) { return n.trim() && n.indexOf(motsEcole(x)) !== -1; })[0];
    if (e) return e;
    return / universite | iae /.test(n) ? CARR.universites[1] : "autre";
  }
  /* Écoles de la liste (noms courts) rangées dans l'ordre de CARR.classement ; une école hors des 20 n'est pas proposée */
  function ecolesClassees() {
    var cl = (CARR.classement || []).map(motsEcole);
    function rang(e) {
      var m = motsEcole(e), premier = " " + m.trim().split(" ")[0] + " ";
      for (var i = 0; i < cl.length; i++) if (cl[i].indexOf(m) !== -1) return i;
      for (var j = 0; j < cl.length; j++) if (premier.length > 4 && cl[j].indexOf(premier) !== -1) return j;
      return -1;
    }
    return (CARR.ecolesListe || []).map(function (e) { return [e, rang(e)]; }).filter(function (x) { return x[1] !== -1; })
      .sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return x[0]; });
  }
  function ecolesConnues() { return ecolesClassees().concat(CARR.universites || []); }
  function groupeDeEcole(e) { return e && e !== "autre" ? groupeEcole({ nom: e }) : (CARR.groupeDefaut || "top20"); }
  function libGroupe(g) { var x = CARR.groupes.filter(function (y) { return y[0] === g; })[0]; return x ? x[1] : g; }
  var ORDRE_ETAPES = { avant: -1, L3: 0, M1: 1, C1: 2, C2: 3, M2: 4, APRES: 4.5, CDI: 5, "1-3": 6, "—": 7 };
  var MOMENT_TXT = { L3: "dès le stage de L3", M1: "dès le M1", C1: "dès la césure P1", C2: "à la césure P2", M2: "au stage de fin d'études", CDI: "au premier emploi", "1-3": "après 1 à 3 ans d'expérience", "—": "hors parcours classique" };
  /* « — » = poste rare depuis ce groupe, pas plus difficile : on prend le niveau du groupe suivant (règle du 01/12).
     S'il n'y en a pas (« — » en Top 20), le poste reste hors parcours classique. */
  function momentPour(po, g) {
    var i = CARR.groupes.map(function (x) { return x[0]; }).indexOf(g);
    if (i < 0) i = 2;
    for (var k = i; k < po.moments.length; k++) { if (po.moments[k] && po.moments[k] !== "—") return po.moments[k]; }
    return "—";
  }
  function accesTxt(code, g) { return (code === "—" ? "Très atypique" : "Réaliste " + MOMENT_TXT[code]) + " depuis une école du " + libGroupe(g); }
  function niveauDe(code) { var k = ORDRE_ETAPES[code]; return k === undefined || k >= 4 ? "Très ambitieux" : (k === 3 ? "Ambitieux" : "Accessible"); }
  /* Règle du 02/12 « viser l'objectif dès qu'il est réaliste » :
     - à partir de la période où le poste devient réaliste (moment d'accès depuis le groupe de l'école), l'objectif est l'option Cible,
       cochée par défaut ; l'option plus sûre passe en Sécurité ;
     - la période d'avant, l'objectif apparaît en Haut (« Tente-le directement ») ;
     - si l'avis Hive est « Réaliste » grâce au travail de l'élève (expériences, réseau, savoir-faire), tout avance d'une période ;
     - un choix déjà fait par l'élève n'est jamais modifié (choix gardés par intitulé, voir pageParcours). */
  var RANG_OPTION = { l3: 0, p1: 2, p2: 3, fe: 4, emploi: 5 };
  var PERIODE_DE_CLE = { l3: "L3", p1: "C1", p2: "C2", fe: "M2", emploi: "CDI" };
  var PERIODE_DES = { L3: "ton stage de L3", C1: "ta césure P1", C2: "ta césure P2", M2: "ton stage de fin d'études", CDI: "ton premier emploi" };
  var AVANCE_SCORE = 70, AVANCE_PERSO = 0.10;
  function rangAcces(code) { return ORDRE_ETAPES[code] === undefined ? 7 : ORDRE_ETAPES[code]; }
  function avanceMeritee(av) { return !!av && av.score >= AVANCE_SCORE && av.perso >= AVANCE_PERSO; }
  /* Première période (clé d'options) où l'objectif est réaliste */
  function realisteCle(A) { return ["l3", "p1", "p2", "fe", "emploi"].filter(function (x) { return RANG_OPTION[x] >= A; })[0] || null; }
  function descObjectif(cle, reel) {
    if (cle === reel) return "Recommandé : ton objectif devient réaliste ici.";
    return cle === "emploi" ? "Recommandé : ton objectif de premier emploi." : (cle === "fe" ? "Recommandé : vise une structure qui embauche ses stagiaires." : "Recommandé : reste sur ton objectif.");
  }
  var DESC_TENTER = { stage: "Tente-le directement : sélectif à ce stade, à ta portée si tu t'y prépares.", emploi: "Tente-le directement : rare depuis ton école, possible avec un réseau bien ciblé." };
  /* Applique la règle à des options écrites à la main (track M&A) ; c = { stage, emploi, haut, hautEmploi, secu, secuEmploi } */
  function viserObjectif(base, A, c) {
    var reel = realisteCle(A), out = {};
    Object.keys(base).forEach(function (cle) {
      var k = RANG_OPTION[cle], emploi = cle === "emploi", tgt = emploi ? c.emploi : c.stage;
      function un(o) {
        if (k === undefined) return o;
        if (k >= A) return [
          [emploi ? c.hautEmploi : c.haut, emploi ? "Les recrutements les plus disputés." : "Le plus sélectif : à tenter en plus, si tes entretiens techniques sont solides."],
          [tgt, descObjectif(cle, reel)],
          [emploi ? c.secuEmploi : c.secu, emploi ? "Repli, avec passerelle possible vers ton objectif." : "Plus sûr à ce stade, et sur la même voie."]];
        if (k === A - 1 && !o.some(function (x) { return x[0] === tgt; })) return [[tgt, emploi ? DESC_TENTER.emploi : DESC_TENTER.stage], o[1], o[2]];
        return o;
      }
      var o = base[cle];
      out[cle] = Array.isArray(o) ? un(o) : { avecExp: un(o.avecExp), sansExp: un(o.sansExp) };
    });
    return out;
  }
  /* Parcours généré pour un poste sans track écrite à la main : même forme que parcours.metiers.ma */
  function trackTheorique(po, g, avance) {
    var fa = po.famille, N = po.libelle, code = momentPour(po, g), A = rangAcces(code) - (avance ? 1 : 0), reel = realisteCle(A);
    var V = (po.voies || []).concat(fa.voies || []).filter(function (v, i, arr) { return v && v !== N && arr.indexOf(v) === i; }).slice(0, 4);
    while (V.length < 3) V.push(V.length ? V[V.length - 1] : "Stage dans le domaine");
    var haut = N + " · structure très sélective";
    var CLE_DE = { 0: "l3", 2: "p1", 3: "p2", 4: "fe" };
    function opts(k) {
      if (k >= A) return [[haut, "Les structures les plus sélectives du métier."], [N, descObjectif(CLE_DE[k], reel)], [V[0], "Plus sûr à ce stade, avec passerelle vers ton objectif."]];
      if (k === A - 1) return [[N, DESC_TENTER.stage], [V[0], "Recommandé : la voie d'accès qui prépare ce poste."], [V[1], "Pour sécuriser une expérience dans le bon domaine."]];
      return [[V[0], "La meilleure voie d'accès à ce stade."], [V[1], "Recommandé : une expérience utile pour la suite."], [V[2], "Pour sécuriser une première expérience."]];
    }
    var emploi = A <= 5 ? [[haut, "Les recrutements les plus disputés."], [N, descObjectif("emploi", reel)], [V[0], "Repli, avec passerelle possible vers ce poste."]]
      : [[N, A === 6 ? "Tente-le directement : recrutement direct rare depuis ton école." : "Parcours très atypique depuis ton école."], [V[0], A === 6 ? "Recommandé : un premier poste qui y mène après 1 à 3 ans." : "Recommandé : un premier poste dans le domaine."], [V[1], "Pour sécuriser un premier emploi."]];
    var p1 = opts(2), r = fa.ressources || {}, comp = fa.competences || [];
    return {
      theorique: true, poste: po, groupe: g, moment: code, niveau: niveauDe(code), avance: !!avance, realiste: reel, rangObjectif: A, cibleStage: N, cibleEmploi: N,
      nom: N, titre: N, repli: V[0], salaire: null,
      echelle: [["v2", V[2], "Voie d'accès"], ["v1", V[1], "Voie d'accès"], ["v0", V[0], "La voie d'accès la plus directe"], ["cible", N, accesTxt(code, g)]],
      cibleEchelle: "cible",
      options: { l3: opts(0), p1: { avecExp: p1, sansExp: p1 }, p2: opts(3), fe: opts(4), emploi: emploi },
      utiles: {},
      manque: comp,
      savoirs: comp,
      objectifs: [
        ["t-cv", "Mettre mon CV au standard du secteur", "Une page, expériences chiffrées", "M1"],
        ["t-reseau", "Contacter 5 anciens de mon école dans ce métier", "Comprendre le poste et ses recrutements", "M1"],
        ["t-cibles", "Lister 20 structures à viser pour ma césure P1", "Cible recommandée : " + p1[1][0], "M1"],
        ["t-competences", "Travailler : " + comp.slice(0, 2).join(", "), "Les bases attendues en entretien", "M1"],
        ["t-livre", "Lire " + (r.livre || "le livre de référence du secteur"), "Le livre de référence du secteur", "M1"],
        ["t-formation", "Suivre " + (r.fr || "une formation reconnue"), "Formation française reconnue", "M1"],
        ["t-candid", "Envoyer 15 candidatures de césure P1", "Vers : " + p1[1][0], "M1"],
        ["t-certif", "Préparer " + (r.intl || "une certification reconnue"), "Pour te différencier", "Césure"]
      ],
      dates: []
    };
  }
  /* Track d'un poste : M&A = track écrite à la main (fonctionnelle) ; autres postes = track théorique */
  /* avance : l'avis Hive est « Réaliste » grâce au travail de l'élève, l'objectif avance d'une période (règle du 02/12) */
  function trackPour(posteId, g, avance) {
    var po = POSTES[posteId];
    if (!po || po.famille.fonctionnel) {
      var ma = D.parcours.metiers.ma, pm = po || POSTES["ma-mid"] || null;
      var marche = { "ma-large": "large", "ma-mid": "mid", "ma-secteur": "mid", "ma-small": "small", "ma-regional": "small" };
      var code = pm ? momentPour(pm, g) : "C2", A = rangAcces(code) - (avance ? 1 : 0);
      var cb = (ma.cibles || {})[pm && pm.id] || (ma.cibles || {})["ma-mid"];
      return Object.assign({}, ma, { titre: po ? po.libelle : ma.titre, poste: pm, fonctionnel: true, cibleEchelle: (po && marche[po.id]) || ma.cibleEchelle,
        groupe: g, moment: code, niveau: niveauDe(code), avance: !!avance, realiste: realisteCle(A), rangObjectif: A,
        cibleStage: cb ? cb.stage : null, cibleEmploi: cb ? cb.emploi : null,
        optionsAvant: ma.options, options: cb ? viserObjectif(ma.options, A, cb) : ma.options });
    }
    var t = trackTheorique(po, g, avance);
    /* Avant la règle du 02/12, les choix étaient gardés par position dans les options calculées sans avance */
    t.optionsAvant = avance ? trackTheorique(po, g, false).options : t.options;
    return t;
  }
  function pourTrack(t) { return t && t.theorique ? "pour " + t.nom : "en M&A"; }
  function etapesDe(p) { var m = p.motif || "les deux"; return m === "logement" ? ["criteres", "dossier"] : (m === "parcours" ? ["parcours"] : ["criteres", "dossier", "parcours"]); }
  function etapeFaite(p, e) {
    if (e === "criteres") return p.statut_recherche === "logé" || !!(p.budget_max && p.date_entree);
    if (e === "dossier") return !!p.garantie;
    if (e === "parcours") return !!(p.metier_vise && p.linkedin_url);
    return false;
  }
  function etapeSuivante(p, etape) {
    var e = etapesDe(p), i = e.indexOf(etape);
    for (var k = i + 1; k < e.length; k++) if (!etapeFaite(p, e[k])) return e[k];
    return "en attente";
  }
  function etapePrecedente(p, etape) { var e = etapesDe(p), i = e.indexOf(etape); return i > 0 ? e[i - 1] : "bienvenue"; }
  function veutLogement(p) { return !!p && p.motif !== "parcours"; }
  function enBienvenue(p) { return !p.motif && p.etape === "criteres" && p.statut_compte === "en attente"; }
  function dossierIncomplet(p) { return !!p && !!p.motif && veutLogement(p) && p.statut_recherche !== "logé" && p.statut_compte !== "archivé" && (!p.garantie || !p.dossier_lien); }
  function completion(p) {
    var parts = [
      ["infos", "Tes infos et ton campus", !!(p.prenom && p.nom && p.programme && p.campus_id)],
      ["criteres", "Tes critères de logement", etapeFaite(p, "criteres")],
      ["dossier", "Ton dossier (garantie et DossierFacile)", !!(p.garantie && p.dossier_lien)],
      ["parcours", "Ton parcours (métier visé et LinkedIn)", etapeFaite(p, "parcours")]
    ];
    var faits = parts.filter(function (x) { return x[2]; }).length;
    return { pct: Math.round(faits / parts.length * 100), manque: parts.filter(function (x) { return !x[2]; }) };
  }
  var AMELIORATIONS = ["Moins cher", "Plus grand", "Plus proche du campus", "Mieux équipé", "Plus calme"];

  function champ(label, html, cls) { return '<label class="field-l' + (cls ? " " + cls : "") + '">' + label + html + "</label>"; }
  /* Dates passées refusées (15/12) : date d'entrée, début de stage, date de départ. La base refuse aussi (déclencheurs). */
  function aujourdhui() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function futur() { return ' min="' + aujourdhui() + '" data-futur'; }
  var MSG_PASSEE = "Cette date est déjà passée : choisis une date à partir d'aujourd'hui.";
  function controlerDates(f) {
    $$("input[data-futur]", f).forEach(function (i) { i.setCustomValidity(i.value && i.value < aujourdhui() ? MSG_PASSEE : ""); });
  }
  document.addEventListener("submit", function (e) { if (e.target && e.target.querySelectorAll) controlerDates(e.target); }, true);
  document.addEventListener("input", function (e) { if (e.target && e.target.matches && e.target.matches("input[data-futur]")) e.target.setCustomValidity(""); }, true);
  function val(v) { return v === null || v === undefined ? "" : ' value="' + esc(v) + '"'; }
  function sel(name, options, cur, vide) {
    return '<select name="' + name + '">' + (vide ? '<option value="">' + vide + "</option>" : "") + options.map(function (o) {
      var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o;
      return '<option value="' + esc(v) + '"' + (cur === v ? " selected" : "") + ">" + esc(t) + "</option>";
    }).join("") + "</select>";
  }
  function stepper(p, etape) {
    var LIB = { bienvenue: "Bienvenue", criteres: "Critères", dossier: "Dossier", parcours: "Parcours", "en attente": veutLogement(p) ? "Validation" : "C'est prêt" };
    var liste = ["bienvenue"].concat(p.motif ? etapesDe(p) : []).concat(["en attente"]);
    var i = liste.indexOf(etape);
    return '<ol class="stepper">' + liste.map(function (e, k) {
      return '<li class="' + (k < i ? "is-done" : (k === i ? "is-now" : "")) + '"><span>' + (k < i ? svg("check", 14) : k + 1) + "</span>" + esc(LIB[e]) + "</li>";
    }).join("") + "</ol>";
  }
  function contactTxt() { return D.contact ? '<a href="mailto:' + esc(D.contact) + '">' + esc(D.contact) + "</a>" : "Hive"; }

  var PROGRAMMES = ["PGE (Programme Grande École)", "Bachelor", "BBA", "MSc ou Mastère spécialisé", "Master universitaire", "Licence", "BUT ou BTS", "Classe préparatoire"];
  var ANNEES_ETUDE = ["L1", "L2", "L3", "M1", "M2", "Autre"];
  var MAJEURES = ["Finance", "Audit, contrôle et comptabilité", "Stratégie et conseil", "Marketing", "Commerce et business development", "Entrepreneuriat", "Data et digital",
    "Supply chain et opérations", "International", "Ressources humaines", "Luxe et retail", "Communication et événementiel", "RSE et finance durable", "Pas encore choisie", "Autre"];
  function champsProgramme(p) {
    return champ("Programme *", '<input name="programme_type" required maxlength="80" list="liste-programmes" placeholder="Ex. PGE, Master, Bachelor"' + val(p.programme_type) + ">" +
        '<datalist id="liste-programmes">' + PROGRAMMES.map(function (x) { return '<option value="' + esc(x) + '">'; }).join("") + "</datalist>") +
      champ("Année *", sel("annee_etude", ANNEES_ETUDE, p.annee_etude || "", "Choisir").replace("<select", "<select required")) +
      champ("Majeure *", sel("majeure", MAJEURES, p.majeure || "", "Choisir").replace("<select", "<select required"));
  }
  function lireProgramme(f) {
    var d = { programme_type: f.programme_type.value.trim(), annee_etude: f.annee_etude.value || null, majeure: f.majeure.value || null };
    d.programme = [d.programme_type, d.annee_etude !== "Autre" ? d.annee_etude : "", d.majeure && d.majeure !== "Autre" && d.majeure !== "Pas encore choisie" ? d.majeure : ""].filter(Boolean).join(" · ");
    return d;
  }
  function formBienvenue(p, avecMotif) {
    if (!p.motif && store.get("parcours.apercu", null)) p = Object.assign({}, p, { motif: "parcours" });
    if (!p.campus_id && store.get("campus_visiteur", null)) p = Object.assign({}, p, { campus_id: store.get("campus_visiteur", null) });
    return (avecMotif ? '<fieldset class="choices motifs"><legend>Qu\'est-ce qui t\'amène sur Hive ? *</legend>' + MOTIFS.map(function (o) {
        return '<label class="choice choice--carte"><input type="radio" name="motif" value="' + o[0] + '" required' + (p.motif === o[0] ? " checked" : "") + "><span><strong>" + o[1] + '</strong><span class="muted">' + o[2] + "</span></span></label>";
      }).join("") + "</fieldset>" : "") +
      '<div class="form-grid">' +
      champ("Prénom *", '<input name="prenom" required maxlength="80" autocomplete="given-name"' + val(p.prenom) + ">") +
      champ("Nom *", '<input name="nom" required maxlength="80" autocomplete="family-name"' + val(p.nom) + ">") +
      champ("Téléphone", '<input name="telephone" type="tel" maxlength="30" autocomplete="tel"' + val(p.telephone) + ">") +
      "</div>" + '<div class="form-grid form-grid--3">' + champsProgramme(p) + "</div>" + champCampus(p) +
      (avecMotif ? '<div class="form-grid">' + champ("Comment as-tu connu Hive ?", sel("connu_par", CONNU_PAR, p.connu_par || "", "Choisis une réponse")) +
        ((store.get("parrain", null) || {}).code
          ? champ("Qui t'a recommandé Hive ?", '<input name="parrain_email" type="text" readonly data-parrain-auto value="Ton ami (lien de parrainage)">') + "</div>" +
            '<p class="help">Tu viens du lien d\'un ami : il est déjà enregistré, rien à remplir.</p>' + (setTimeout(remplirParrain, 0) && "")
          : champ("Qui t'a recommandé Hive ? <span class=\"muted\">(son email, facultatif)</span>", '<input name="parrain_email" type="email" maxlength="200" autocomplete="off" placeholder="prenom.nom@exemple.fr"' + val(p.parrain_email) + ">") + "</div>") : "");
  }
  /* Réponse déclarée à l'inscription (07/12), en plus de l'origine mesurée (UTM) */
  /* Lien de parrainage (19/12) : on affiche qui recommande (prénom, email masqué), l'adresse complète reste cachée */
  async function remplirParrain() {
    var i = $("[data-parrain-auto]"), lp = store.get("parrain", null), c0 = sb();
    if (!i || !lp || !lp.code || !c0) return;
    var r = await c0.rpc("parrain_apercu", { p_code: lp.code });
    var x = r && r.data && r.data[0];
    if (x && i.isConnected) i.value = x.prenom + " · " + x.email_masque;
  }
  var CONNU_PAR = ["Instagram", "Facebook", "LinkedIn", "TikTok", "Un·e ami·e ou camarade", "BDE ou association", "Junior-Entreprise", "Mon école", "Une agence immobilière", "Recherche Google", "Autre"];
  function lireBienvenue(f) {
    var d = Object.assign({
      prenom: f.prenom.value.trim(), nom: f.nom.value.trim(), telephone: f.telephone.value.trim() || null,
      campus_id: f.campus_id.value && f.campus_id.value !== "autre" ? f.campus_id.value : null,
      _campusAutre: f.campus_id.value === "autre" ? { nom: f.campus_nom.value.trim(), lieu: f.campus_lieu.value.trim(),
        lat: f.campus_lieu.dataset.lat ? Number(f.campus_lieu.dataset.lat) : null, lon: f.campus_lieu.dataset.lon ? Number(f.campus_lieu.dataset.lon) : null } : null
    }, lireProgramme(f));
    if (d._campusAutre && d._campusAutre.lat == null) d._erreur = "Choisis l'adresse de ton campus dans la liste proposée : Hive s'en sert pour te proposer les logements autour.";
    var mo = f.querySelector('[name="motif"]:checked');
    if (mo) d.motif = mo.value;
    if (f.connu_par) d.connu_par = f.connu_par.value || null;
    if (f.parrain_email && !f.parrain_email.readOnly) d.parrain_email = f.parrain_email.value.trim().toLowerCase() || null;
    var lp = store.get("parrain", null);
    if (f.parrain_email && lp && lp.code) d.parrain_ref = lp.code;
    return d;
  }
  function formCriteres(p) {
    var a = p.ameliorations || [];
    return '<fieldset class="choices"><legend>Où en es-tu ?</legend>' +
      [["je recherche", "Je cherche un logement"], ["en veille", "Je suis logé·e, mais je regarde s'il y a mieux"], ["logé", "Je suis logé·e, je ne cherche pas pour l'instant"]].map(function (o) {
        return '<label class="choice"><input type="radio" name="statut_recherche" value="' + o[0] + '"' + ((p.statut_recherche || "je recherche") === o[0] ? " checked" : "") + "><span>" + o[1] + "</span></label>";
      }).join("") + "</fieldset>" +
      '<fieldset class="choices" data-ameliorations><legend>Ce que tu veux améliorer</legend><div class="pills">' +
      AMELIORATIONS.map(function (x) { return '<label class="pill-check"><input type="checkbox" name="ameliorations" value="' + esc(x) + '"' + (a.indexOf(x) !== -1 ? " checked" : "") + "><span>" + esc(x) + "</span></label>"; }).join("") +
      "</div></fieldset>" +
      '<div data-criteres-recherche><div class="form-grid">' +
      champ("Budget maximum, charges comprises (€/mois) *", '<input name="budget_max" type="number" min="100" max="5000" step="10" required' + val(p.budget_max) + ">") +
      champ("Surface minimum (m²)", '<input name="surface_min" type="number" min="0" max="300"' + val(p.surface_min) + ">") +
      champ("Meublé", sel("meuble", [["oui", "Meublé"], ["non", "Non meublé"], ["indifférent", "Peu importe"]], p.meuble || "indifférent")) +
      champ("Date d'entrée souhaitée *", '<input name="date_entree" type="date" required' + futur() + val(p.date_entree) + ">") +
      champ("Durée", sel("duree", ["6 mois ou moins", "1 an", "2 ans ou plus"], p.duree, "Choisir")) +
      champ("Quartiers préférés", '<input name="quartiers" maxlength="300" placeholder="Ex. 6e, 8e, près du métro"' + val(p.quartiers) + ">") +
      "</div>" + formZone(p, CTX && CTX.campusVu) + "</div>" +
      '<p class="help" data-criteres-loge hidden>Pas besoin de budget ni de date pour l\'instant : tu pourras les indiquer depuis ton compte le jour où tu chercheras.</p>';
  }
  function champCampus(p) {
    var liste = ((CTX && CTX.liste) || []).filter(function (x) { return x.statut === "validé" || x.id === p.campus_id; });
    var ecoles = [];
    liste.forEach(function (x) { var e = ecoleDe(x); if (ecoles.indexOf(e) === -1) ecoles.push(e); });
    ecoles.sort(function (a, b) { return rangEcole(a) - rangEcole(b) || a.localeCompare(b, "fr"); });
    var opts = '<option value="">Choisir</option>' + ecoles.map(function (e) {
      var cs = liste.filter(function (x) { return ecoleDe(x) === e; }).sort(function (a, b) { return a.nom.localeCompare(b.nom, "fr"); });
      return '<optgroup label="' + esc(e) + '">' + cs.map(function (x) {
        var lib = String(x.nom).split(" · ")[1] || x.nom;
        return '<option value="' + esc(x.id) + '"' + (x.id === p.campus_id ? " selected" : "") + ">" + esc(lib + (x.statut === "proposé" ? " (en attente de validation)" : "")) + "</option>";
      }).join("") + "</optgroup>";
    }).join("") + '<optgroup label="Autre"><option value="autre">Autre campus…</option></optgroup>';
    return '<div class="form-grid">' + champ("Ton campus *", '<select name="campus_id" required>' + opts + "</select>") + "</div>" +
      '<div class="form-grid" data-campus-autre hidden>' +
      champ("École et campus *", '<input name="campus_nom" maxlength="120" placeholder="Ex. ESSEC · Cergy">') +
      champAdresseLibre("campus_lieu", "Adresse du campus *", "", "Ex. 3 avenue Bernard Hirsch, Cergy") +
      '<p class="help">Hive ajoute ton campus à la liste après vérification. En attendant, ton inscription continue normalement et tes logements sont cherchés autour de cette adresse.</p></div>';
  }
  function lireCriteres(f) {
    var a = $$('[name="ameliorations"]:checked', f).map(function (x) { return x.value; });
    var n = function (k) { return f[k].value ? Number(f[k].value) : null; };
    return Object.assign({
      statut_recherche: (f.querySelector('[name="statut_recherche"]:checked') || {}).value || "je recherche",
      ameliorations: a, budget_max: n("budget_max"), surface_min: n("surface_min"), meuble: f.meuble.value || null,
      date_entree: f.date_entree.value || null, duree: f.duree.value || null, quartiers: f.quartiers.value.trim() || null
    }, f.zone_rayon_km ? lireZone(f) : {});
  }
  function formDossier(p) {
    return '<div class="checklist"><strong>Les pièces que demandent les propriétaires</strong><ul>' +
      "<li>" + ico("check") + "Pièce d'identité</li><li>" + ico("check") + "Certificat de scolarité ou contrat de stage</li>" +
      "<li>" + ico("check") + "Justificatif de ressources : bourse, gratification, aide des parents</li><li>" + ico("check") + "Garantie : certificat Visale ou dossier du garant</li></ul>" +
      '<p class="help">Rassemble-les sur <a href="https://dossierfacile.logement.gouv.fr/" target="_blank" rel="noopener">DossierFacile</a>, le service gratuit de l\'État : il vérifie tes pièces et te donne un lien à partager. Hive ne stocke aucun document.</p></div>' +
      '<div class="form-grid">' +
      champ("Garantie *", sel("garantie", ["Visale", "Garant familial", "Autre garantie", "Pas encore de garant"], p.garantie, "Choisir").replace("<select", "<select required")) +
      '<div data-visale' + (p.garantie === "Visale" ? "" : " hidden") + ">" + champ("Ton visa Visale", sel("visale_visa", [["obtenu", "Obtenu"], ["en cours", "Demande en cours"], ["pas encore", "Pas encore demandé"]], p.visale_visa, "Choisir")) + "</div>" +
      "</div>" +
      champ("Lien DossierFacile « avec les pièces »", '<input name="dossier_lien" type="url" maxlength="500" placeholder="https://..."' + val(p.dossier_lien) + ">") +
      '<p class="help">Dans DossierFacile, copie le lien de partage <strong>avec les pièces</strong> : c\'est celui dont l\'agence a besoin pour étudier ta candidature. Le visa Visale se demande gratuitement sur <a href="https://www.visale.fr/" target="_blank" rel="noopener">visale.fr</a>.</p>' +
      '<label class="check-line check-line--light"><input type="checkbox" name="premiere_location"' + (p.premiere_location ? " checked" : "") + "><span>C'est ma première location</span></label>" +
      '<p class="help" data-premiere' + (p.premiere_location ? "" : " hidden") + ">Pas encore d'historique de loyers ? Hive met en avant d'autres atouts auprès du propriétaire : ta garantie Visale ou ton garant, ton contrat de stage et ton statut d'étudiant.</p>";
  }
  function lireDossier(f) {
    return { garantie: f.garantie.value || null, visale_visa: f.garantie.value === "Visale" ? (f.visale_visa.value || null) : null,
      dossier_lien: f.dossier_lien.value.trim() || null, premiere_location: f.premiere_location.checked };
  }
  function selectPostes(fam, cur) {
    var fa = CARR.familles.filter(function (x) { return x.id === fam; })[0];
    return '<select name="metier_vise"' + (fa ? " required" : "") + '><option value="">Choisir</option>' + (fa ? fa.postes.map(function (x) {
      return '<option value="' + esc(x[0]) + '"' + (cur === x[0] ? " selected" : "") + ">" + esc(x[1]) + "</option>";
    }).join("") : "") + "</select>";
  }
  function formParcours(p) {
    if (!p.annee_actuelle && ["L3", "M1", "M2"].indexOf(p.annee_etude) !== -1) p = Object.assign({}, p, { annee_actuelle: p.annee_etude });
    var ap = !p.metier_vise ? store.get("parcours.apercu", null) : null;
    if (ap && POSTES[ap.poste]) p = Object.assign({}, p, { metier_vise: POSTES[ap.poste].libelle, annee_actuelle: p.annee_actuelle || ap.annee });
    var mv = p.metier_vise || "", pv = posteDe(mv), autre = mv !== "" && !pv;
    if (mv === "Autre") mv = "";
    var fam = pv ? pv.famille.id : (autre ? "autre" : "");
    return '<div class="form-grid">' +
      champ("Domaine visé *", '<select name="domaine" required><option value="">Choisir</option>' + CARR.familles.map(function (fa) {
        return '<option value="' + fa.id + '"' + (fam === fa.id ? " selected" : "") + ">" + esc(fa.nom) + "</option>";
      }).join("") + '<option value="autre"' + (fam === "autre" ? " selected" : "") + ">Autre domaine</option></select>") +
      '<div data-poste' + (fam && fam !== "autre" ? "" : " hidden") + ">" + champ("Poste visé à la sortie de l'école *", selectPostes(fam, pv ? pv.id : "")) + "</div>" +
      "</div>" +
      champ("Où en es-tu aujourd'hui ? *", sel("annee_actuelle", ANNEE_ACTUELLE, p.annee_actuelle || "", "Choisir").replace("<select", "<select required")) +
      "<div data-jauge-form>" + jaugeForm(pv ? pv.id : "", p.annee_actuelle) + "</div>" +
      '<div class="stack-sm" data-metier-autre' + (fam === "autre" ? "" : " hidden") + ">" +
      champ("Quel métier vises-tu à la sortie de l'école ? *", '<input name="metier_autre" maxlength="80" placeholder="Ex. juriste d\'affaires, chef de projet événementiel"' + (fam === "autre" ? " required" : "") + val(autre ? mv : null) + ">") + "</div>" +
      '<p class="help">Le métier de ton premier emploi après le diplôme, pas celui de ton prochain stage.</p>' +
      champ("Ton profil LinkedIn *", '<input name="linkedin_url" type="text" inputmode="url" autocapitalize="off" autocorrect="off" spellcheck="false" required maxlength="300" placeholder="linkedin.com/in/ton-nom"' + val(p.linkedin_url) + ">") +
      '<p class="help">Sur l\'appli LinkedIn : ton profil, puis « … » et « Partager via », puis « Copier ». Le lien avec ou sans https:// marche. En le donnant, tu acceptes que Hive lise ton profil public pour pré-remplir ton parcours (<a href="cgu.html#linkedin">en savoir plus</a>).</p>' +
      champ("Ton objectif en une phrase", '<textarea name="objectif" maxlength="500" placeholder="' + esc("Ex. un stage de césure" + (villeDe(CTX && CTX.campus) ? " à " + villeDe(CTX && CTX.campus) : "") + " en juillet " + (new Date().getFullYear() + 1) + " dans le métier que je vise") + '">' + esc(p.objectif || "") + "</textarea>") +
      zoneDictee();
  }
  /* LinkedIn (19/12, retour Clarity) : on accepte le lien tel que l'élève le colle (sans https://, www, appli, lnkd.in) */
  function lienLinkedin(v) {
    v = String(v || "").trim().replace(/\s+/g, "");
    if (!v) return null;
    if (/^(www\.|[a-z]{2}\.)?linkedin\.com\//i.test(v) || /^lnkd\.in\//i.test(v)) v = "https://" + v;
    return v.replace(/^http:\/\//i, "https://");
  }
  function lireParcours(f) {
    var dom = f.domaine.value;
    var mv = dom === "autre" ? f.metier_autre.value.trim() : ((POSTES[f.metier_vise.value] || {}).libelle || "");
    return { metier_vise: mv || null, annee_actuelle: f.annee_actuelle.value || null, linkedin_url: lienLinkedin(f.linkedin_url.value), objectif: f.objectif.value.trim() || null };
  }
  /* Avis Hive dès le choix du poste (avant tout historique) */
  function jaugeForm(posteId, annee) {
    if (!posteId || !POSTES[posteId] || !annee) return "";
    return jaugeHtml(avisObjectif(POSTES[posteId], groupeEcole(CTX && (CTX.campus || CTX.campusVu)), annee, [], []), true);
  }

  /* Dictée vocale : bouton « Dicter » sous chaque champ de texte long (reconnaissance vocale du navigateur) */
  var SR_DICTEE = window.SpeechRecognition || window.webkitSpeechRecognition;
  function zoneDictee() {
    return '<div class="dictee"><button type="button" class="btn btn--ghost btn--sm" data-dictee aria-pressed="false">' + svg("mic", 16) + "<span>Dicter</span></button>" +
      '<span class="help" data-dictee-aide>Parle, le texte s\'écrit tout seul.</span></div>';
  }
  function initDictee() {
    if (!SR_DICTEE) return;
    document.documentElement.classList.add("has-dictee");
    var rec = null, zoneEnCours = null;
    function champDe(zone) {
      var prev = zone.previousElementSibling;
      if (!prev) return null;
      return prev.matches("textarea") ? prev : prev.querySelector("textarea");
    }
    function fin() {
      var zone = zoneEnCours, ta = zone && champDe(zone);
      rec = null; zoneEnCours = null;
      if (!zone) return;
      var b = zone.querySelector("[data-dictee]");
      b.setAttribute("aria-pressed", "false"); b.classList.remove("is-rec");
      b.querySelector("span").textContent = "Dicter";
      zone.querySelector("[data-dictee-aide]").textContent = "Parle, le texte s'écrit tout seul.";
      if (ta) { ta.value = ta.value.trim().replace(/^./, function (c) { return c.toUpperCase(); }); ta.dispatchEvent(new Event("input", { bubbles: true })); }
    }
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-dictee]");
      if (!b) return;
      var zone = b.closest(".dictee"), ta = champDe(zone);
      if (!ta) return;
      if (rec) { var memeZone = zoneEnCours === zone; rec.stop(); if (memeZone) return; }
      try { rec = new SR_DICTEE(); } catch (err) { toast("La dictée n'est pas disponible sur ce navigateur."); return; }
      zoneEnCours = zone;
      var r = rec, base = ta.value.trim(), max = Number(ta.getAttribute("maxlength")) || 2000;
      r.lang = "fr-FR"; r.interimResults = true; r.continuous = true;
      r.onresult = function (ev) {
        var txt = "";
        for (var i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript;
        ta.value = ((base ? base + " " : "") + txt.trim()).slice(0, max);
      };
      r.onerror = function (ev) {
        if (ev.error === "not-allowed" || ev.error === "service-not-allowed") toast("Autorise l'accès au micro pour dicter.");
        else if (ev.error === "no-speech") toast("Je n'ai rien entendu. Réessaie.");
        else if (ev.error === "network") toast("La dictée a besoin d'une connexion internet.");
      };
      r.onend = function () { if (rec === r || rec === null) fin(); };
      try { r.start(); } catch (err) { fin(); return; }
      b.setAttribute("aria-pressed", "true"); b.classList.add("is-rec");
      b.querySelector("span").textContent = "Arrêter";
      zone.querySelector("[data-dictee-aide]").textContent = "J'écoute… Clique sur Arrêter quand tu as fini.";
      track("dictee_" + (ta.name || "texte"));
    });
    document.addEventListener("submit", function () { if (rec) rec.stop(); }, true);
  }
  function verifier(f, data) {
    if (!f.checkValidity()) { f.reportValidity(); return false; }
    if (data._erreur) { var er = data._erreur; delete data._erreur; return er; }
    if (data.dossier_lien && !/^https:\/\//i.test(data.dossier_lien)) return "Le lien de ton dossier doit commencer par https://";
    if (data.linkedin_url && !/^https:\/\/(([a-z]+\.)?linkedin\.com|lnkd\.in)\//i.test(data.linkedin_url)) {
      var li = f.linkedin_url, msgLi = "Ce n'est pas un lien LinkedIn. Colle le lien de ton profil, par exemple linkedin.com/in/ton-nom.";
      if (li) { li.setCustomValidity(msgLi); li.reportValidity(); li.addEventListener("input", function () { li.setCustomValidity(""); }, { once: true }); }
      return msgLi;
    }
    return true;
  }

  async function pageCompte() {
    var c = sb();
    var root = $("#compte");
    if (!c) { root.innerHTML = '<p class="empty glass">Connexion impossible pour le moment. Réessaie plus tard.</p>'; return; }
    var recuperation = RECUPERATION;

    async function afficher() {
      if (!CTX) await contexte();
      var m = await moi();
      CTX.m = m;
      majShell(CTX);
      if (recuperation && m.session) return ecranNouveauMotDePasse();
      if (!m.session) return ecranConnexion(window.location.hash === "#connexion" ? "connexion" : "inscription");
      if (!m.profil) { root.innerHTML = '<p class="empty glass">Ton compte se prépare… Recharge la page dans quelques secondes.</p>'; return; }
      var p = m.profil;
      if (p.statut_compte === "archivé") return ecranMessage("Ton compte est en cours de suppression",
        "Ta demande a été enregistrée le " + new Date(p.suppression_demandee_le || Date.now()).toLocaleDateString("fr-FR") + ". L'équipe Hive supprime tes données dans un délai d'un mois au plus. Si c'est une erreur, écris à " + contactTxt() + ".");
      if (p.statut_compte === "refusé") return ecranMessage("Ton compte n'a pas été validé", "Hive n'a pas pu valider ton inscription. Pour en savoir plus, écris à " + contactTxt() + ".", m);
      if (AJOUT === "logement" && p.motif === "parcours" && p.statut_compte !== "validé") {
        AJOUT = null;
        await c.from("profils").update({ motif: "les deux", etape: "criteres" }).eq("id", p.id);
        return afficher();
      }
      if (p.statut_compte === "validé") return monEspace(m);
      if (p.etape === "en attente") return ecranAttente(m);
      return ecranEtape(m);
    }

    function ecranConnexion(mode) {
      mode = mode || "inscription";
      var depuisAnnonce = /depuis=annonce/.test(window.location.search);
      root.innerHTML = '<section class="glass card auth">' +
        (depuisAnnonce && mode === "inscription" ? '<p class="alerte-ligne alerte-ligne--info">' + ico("info") + "<span>Crée ton compte pour voir l'adresse, toutes les photos et postuler.</span></p>" : "") +
        (mode === "inscription" ? '<p class="flou-gratuit">' + ico("check") + PHRASE_GRATUIT + "</p>" : "") +
        '<div class="segmented glass" role="group" aria-label="Compte"><button type="button" data-mode="inscription" aria-pressed="' + (mode === "inscription") + '">Créer mon compte</button>' +
        '<button type="button" data-mode="connexion" aria-pressed="' + (mode === "connexion") + '">Me connecter</button></div>' +
        '<form id="form-auth" class="stack">' +
        champ("Email *", '<input name="email" type="email" required autocomplete="email" maxlength="200">') +
        champ("Mot de passe *" + (mode === "inscription" ? ' <span class="muted">(8 caractères minimum)</span>' : ""), '<input name="password" type="password" required minlength="8" autocomplete="' + (mode === "inscription" ? "new-password" : "current-password") + '">') +
        (mode === "inscription" ? '<label class="check-line check-line--light"><input type="checkbox" name="rgpd" required><span>J\'accepte les <a href="cgu.html" target="_blank" rel="noopener">conditions d\'utilisation</a> de Hive.</span></label>' : "") +
        '<p class="form-error" role="alert" id="auth-erreur"></p>' +
        '<button type="submit" class="btn btn--full">' + (mode === "inscription" ? "Créer mon compte" : "Me connecter") + "</button>" +
        (mode === "connexion" ? '<button type="button" class="link-btn link-btn--dark" data-oubli>Mot de passe oublié ?</button>' : "") + "</form></section>";
      var oubli = root.querySelector("[data-oubli]");
      if (oubli) oubli.addEventListener("click", async function () {
        var f = $("#form-auth"), err = $("#auth-erreur"), email = f.email.value.trim();
        if (!email || !f.email.checkValidity()) { err.textContent = "Écris d'abord ton email, puis clique sur « Mot de passe oublié ? »."; f.email.focus(); return; }
        oubli.disabled = true;
        var r = await c.auth.resetPasswordForEmail(email, { redirectTo: avecHtml(window.location.href.split("?")[0].split("#")[0]) });
        oubli.disabled = false;
        err.textContent = "";
        if (r.error) { err.textContent = /rate|seconds/i.test(r.error.message || "") ? "Trop de demandes : réessaie dans une minute." : "L'envoi n'a pas marché. Réessaie dans un instant."; return; }
        root.innerHTML = '<section class="glass card"><h2>Vérifie ta boîte mail</h2><p class="sub">Si un compte existe pour ' + esc(email) + ", tu vas recevoir un lien pour choisir un nouveau mot de passe.</p></section>";
        track("mot_de_passe_oublie");
      });
      root.querySelector(".segmented").addEventListener("click", function (e) {
        var b = e.target.closest("[data-mode]");
        if (b) ecranConnexion(b.getAttribute("data-mode"));
      });
      $("#form-auth").addEventListener("submit", async function (e) {
        e.preventDefault();
        var f = e.target, err = $("#auth-erreur"), btn = f.querySelector('[type="submit"]');
        err.textContent = "";
        if (!f.checkValidity()) { f.reportValidity(); return; }
        btn.disabled = true;
        var email = f.email.value.trim(), pw = f.password.value, r;
        if (mode === "inscription") {
          r = await c.auth.signUp({ email: email, password: pw, options: { emailRedirectTo: avecHtml(window.location.href.split("?")[0]), data: origineMeta() } });
          if (!r.error) store.set("origine", null);
          if (!r.error && !r.data.session) {
            root.innerHTML = '<section class="glass card"><h2>Vérifie ta boîte mail</h2><p class="sub">Clique sur le lien envoyé à ' + esc(email) + " pour activer ton compte, puis reviens ici.</p></section>";
            return;
          }
          if (!r.error) track("inscription");
        } else {
          r = await c.auth.signInWithPassword({ email: email, password: pw });
        }
        btn.disabled = false;
        if (r.error) {
          var msg = r.error.message || "";
          err.textContent = /already registered|already been registered/i.test(msg) ? "Un compte existe déjà avec cet email : connecte-toi." :
            /invalid login/i.test(msg) ? "Email ou mot de passe incorrect." :
            /password/i.test(msg) ? "Mot de passe trop faible : 8 caractères minimum." : "Ça n'a pas marché. Réessaie dans un instant.";
          return;
        }
        afficher();
      });
    }

    function ecranEtape(m) {
      var p = m.profil, etape = enBienvenue(p) ? "bienvenue" : p.etape;
      var titres = {
        bienvenue: ["Bienvenue sur Hive", "Deux minutes pour te présenter. Tu pourras compléter le reste quand tu veux."],
        criteres: ["Tes critères de recherche", "Pour que Hive te propose les bons logements."],
        dossier: ["Ton dossier", "Ce que les propriétaires demandent, et comment le préparer. Tu peux aussi le faire plus tard."],
        parcours: ["Ton parcours", "Choisis le métier que tu vises : Hive trace ton chemin pour y arriver."]
      };
      var corps = etape === "bienvenue" ? formBienvenue(p, true) : (etape === "criteres" ? formCriteres(p) : (etape === "dossier" ? formDossier(p) : formParcours(p)));
      var derniere = etape !== "bienvenue" && etapeSuivante(p, etape) === "en attente";
      root.innerHTML = stepper(p, etape) + '<section class="glass card"><h2>' + titres[etape][0] + '</h2><p class="sub">' + titres[etape][1] + "</p>" +
        '<form id="form-etape" class="stack" novalidate>' + corps +
        '<p class="form-error" role="alert" id="etape-erreur"></p><div class="pack__actions">' +
        (etape !== "bienvenue" ? '<button type="button" class="btn btn--ghost" data-retour>Retour</button>' : "") +
        '<button type="submit" class="btn">' + (derniere ? "Terminer mon inscription" : "Continuer") + "</button>" +
        (etape === "dossier" ? '<button type="button" class="link-btn link-btn--dark" data-plus-tard>Je le ferai plus tard</button>' : "") +
        "</div></form></section>" +
        piedCompte();
      brancherFormulaire(m, null, etape);
    }
    /* Inscription : chaque étape garde en mémoire ce que l'élève a saisi (retour arrière, rechargement), jusqu'à son enregistrement */
    var CLE_BROUILLON = "hive.inscription.brouillon";
    function brouillons() { try { return JSON.parse(sessionStorage.getItem(CLE_BROUILLON) || "{}"); } catch (e) { return {}; } }
    function garderBrouillon(etape, valeurs) {
      try { var b = brouillons(); if (valeurs) b[etape] = valeurs; else delete b[etape]; sessionStorage.setItem(CLE_BROUILLON, JSON.stringify(b)); } catch (e) { /* navigation privée */ }
    }
    function lireChamps(f) {
      var o = {};
      $$("input, select, textarea", f).forEach(function (el) {
        if (!el.name || el.type === "submit" || el.type === "button" || el.type === "password") return;
        if (el.type === "radio") { if (el.checked) o[el.name] = el.value; }
        else if (el.type === "checkbox") { o[el.name] = o[el.name] || []; if (el.checked) o[el.name].push(el.value); }
        else o[el.name] = el.value;
      });
      return o;
    }
    function remplirChamps(f, o) {
      var dependants = ["motif", "statut_recherche", "campus_id", "garantie", "domaine", "zone_type", "premiere_location"];
      function passe(declencher) {
        Object.keys(o || {}).forEach(function (k) {
          $$('[name="' + k + '"]', f).forEach(function (el) {
            if (el.type === "radio") el.checked = el.value === o[k];
            else if (el.type === "checkbox") el.checked = (o[k] || []).indexOf(el.value) !== -1;
            else if (o[k] != null) el.value = o[k];
            if (declencher && dependants.indexOf(k) !== -1 && (el.type !== "radio" || el.checked)) el.dispatchEvent(new Event("change", { bubbles: true }));
          });
        });
      }
      passe(true);
      passe(false);
    }
    function brancherFormulaire(m, apres, etapeVue) {
      var f = $("#form-etape"), etape = etapeVue || m.profil.etape;
      var am = f.querySelector("[data-ameliorations]");
      brancherZone(f, m.profil);
      function majAm() {
        var sr = (f.querySelector('[name="statut_recherche"]:checked') || {}).value;
        if (am) am.hidden = sr !== "en veille";
        /* « Je suis logé·e, je ne cherche pas » (19/12) : budget, date et zone ne sont pas demandés */
        var bloc = f.querySelector("[data-criteres-recherche]"), note = f.querySelector("[data-criteres-loge]");
        if (bloc) {
          var loge = sr === "logé";
          bloc.hidden = loge; if (note) note.hidden = !loge;
          if (f.budget_max) f.budget_max.required = !loge;
          if (f.date_entree) f.date_entree.required = !loge;
        }
      }
      majAm();
      if (f.campus_lieu) brancherAdresseLibre(f.campus_lieu, null);
      f.addEventListener("change", function (e) {
        if (e.target.name === "statut_recherche") majAm();
        if (e.target.name === "premiere_location") { var pr = f.querySelector("[data-premiere]"); if (pr) pr.hidden = !e.target.checked; }
        if (e.target.name === "campus_id") {
          var ca = f.querySelector("[data-campus-autre]"), autreC = e.target.value === "autre";
          if (ca) { ca.hidden = !autreC; f.campus_nom.required = autreC; f.campus_lieu.required = autreC; if (autreC) f.campus_nom.focus(); }
        }
        if (e.target.name === "garantie") { var vz = f.querySelector("[data-visale]"); if (vz) vz.hidden = e.target.value !== "Visale"; }
        if (e.target.name === "domaine") {
          var dv = e.target.value, estAutre = dv === "autre", zp = f.querySelector("[data-poste]"), ma = f.querySelector("[data-metier-autre]");
          if (zp) { zp.innerHTML = champ("Poste visé à la sortie de l'école *", selectPostes(estAutre ? "" : dv, "")); zp.hidden = !dv || estAutre; }
          if (ma) { ma.hidden = !estAutre; f.metier_autre.required = estAutre; }
          if (estAutre) f.metier_autre.focus(); else if (dv && f.metier_vise) f.metier_vise.focus();
        }
        if (["domaine", "metier_vise", "annee_actuelle"].indexOf(e.target.name) !== -1) {
          var jf = f.querySelector("[data-jauge-form]");
          if (jf) jf.innerHTML = f.domaine && f.domaine.value !== "autre" && f.metier_vise ? jaugeForm(f.metier_vise.value, f.annee_actuelle.value) : "";
        }
      });
      if (!apres) {
        var b0 = brouillons()[etape];
        if (b0) remplirChamps(f, b0);
        f.addEventListener("input", function () { garderBrouillon(etape, lireChamps(f)); });
        f.addEventListener("change", function () { garderBrouillon(etape, lireChamps(f)); });
      }
      var r = f.querySelector("[data-retour]");
      if (r) r.addEventListener("click", async function () {
        var prev = etapePrecedente(m.profil, etape);
        garderBrouillon(etape, lireChamps(f));
        if (prev === "bienvenue") garderBrouillon("bienvenue", Object.assign({}, brouillons().bienvenue || {}, { motif: m.profil.motif }));
        await c.from("profils").update(prev === "bienvenue" ? { motif: null, etape: "criteres" } : { etape: prev }).eq("id", m.profil.id);
        afficher();
      });
      var pt = f.querySelector("[data-plus-tard]");
      if (pt) pt.addEventListener("click", async function () {
        await c.from("profils").update({ etape: etapeSuivante(m.profil, "dossier") }).eq("id", m.profil.id);
        track("dossier_plus_tard");
        afficher();
      });
      f.addEventListener("submit", async function (e) {
        e.preventDefault();
        var cible = apres ? apres.etape : etape;
        var data = cible === "bienvenue" || cible === "infos" ? lireBienvenue(f) : (cible === "criteres" ? lireCriteres(f) : (cible === "dossier" ? lireDossier(f) : lireParcours(f)));
        var ok = verifier(f, data);
        if (ok !== true) { if (ok) $("#etape-erreur").textContent = ok; return; }
        if (apres && apres.motif) data.motif = apres.motif;
        if (!apres) {
          var futur = Object.assign({}, m.profil, data);
          data.etape = cible === "bienvenue" ? (etapesDe(futur).filter(function (e) { return !etapeFaite(futur, e); })[0] || "en attente") : etapeSuivante(futur, cible);
        }
        var btn = f.querySelector('[type="submit"]');
        btn.disabled = true;
        if (data._campusAutre) {
          var ins = await c.from("campus").insert({ nom: data._campusAutre.nom, lieu: data._campusAutre.lieu, lat: data._campusAutre.lat, lon: data._campusAutre.lon, statut: "proposé", propose_par: m.profil.id }).select("id").single();
          if (ins.error) { btn.disabled = false; $("#etape-erreur").textContent = "Ton campus n'a pas pu être ajouté. Réessaie."; return; }
          data.campus_id = ins.data.id;
          CAMPUS_LISTE = null; CTX = null;
        }
        if ("_campusAutre" in data) delete data._campusAutre;
        var u = await c.from("profils").update(data).eq("id", m.profil.id);
        btn.disabled = false;
        if (u.error) { $("#etape-erreur").textContent = "L'enregistrement n'a pas marché. Vérifie tes réponses et réessaie."; return; }
        if (!apres) garderBrouillon(cible, null);
        /* Campus enregistré : on relit le contexte, sinon l'avis Hive de l'étape suivante ignorait l'école (incident du 04/12) */
        if ("campus_id" in data) CTX = null;
        track(apres ? "profil_modifie": (data.etape === "en attente" ? "inscription_envoyee" : cible + "_ok"));
        if (apres) toast("C'est enregistré.");
        /* Fin de l'inscription (19/12) : direction la recherche de logement (le parcours pour qui ne vient que pour lui) */
        if (!apres && data.etape === "en attente") { var mo = data.motif || m.profil.motif; window.location.href = mo === "parcours" ? "parcours.html" : "index.html"; return; }
        afficher();
      });
    }

    function recap(p) {
      return '<dl class="costs costs--recap">' +
        [["Ce qui t'amène", ({ logement: "Logement", parcours: "Parcours", "les deux": "Logement et parcours" })[p.motif] || "—"],
         ["Recherche", p.statut_recherche === "je recherche" ? "Je cherche un logement" : (p.statut_recherche === "en veille" ? "Logé·e, je regarde s'il y a mieux" + (p.ameliorations && p.ameliorations.length ? " (" + p.ameliorations.join(", ").toLowerCase() + ")" : "") : "Logé·e, pas de recherche")],
         ["Budget", p.budget_max ? euros(p.budget_max) + " /mois CC" : "—"], ["Surface", p.surface_min ? p.surface_min + " m² et plus" : "—"],
         ["Meublé", { oui: "Oui", non: "Non", "indifférent": "Peu importe" }[p.meuble] || "—"],
         ["Entrée", p.date_entree ? new Date(p.date_entree + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "—"],
         ["Campus", (function () { var x = ((CTX && CTX.liste) || []).filter(function (k) { return k.id === p.campus_id; })[0]; return x ? x.nom + (x.statut === "proposé" ? " (en attente de validation)" : "") : "—"; })()],
         ["Garantie", (p.garantie || "—") + (p.garantie === "Visale" && p.visale_visa ? " · visa " + ({ obtenu: "obtenu", "en cours": "demandé", "pas encore": "pas encore demandé" }[p.visale_visa]) : "")],
         ["Dossier", p.dossier_lien ? "Lien DossierFacile ajouté" : "À compléter"], ["Objectif", p.metier_vise || "—"]
        ].map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>";
    }
    function ecranAttente(m) {
      var p = m.profil;
      root.innerHTML = stepper(p, "en attente") + (veutLogement(p)
        ? '<section class="glass card wait"><span class="bubble">' + svg("cal", 22) + "</span><h2>Merci " + esc(p.prenom || "") + ", c'est envoyé</h2>" +
          '<p class="sub">Tu auras accès à tout le site d\'ici 24 h, nous t\'enverrons un mail pour te prévenir.</p></section>'
        : '<section class="glass card wait"><span class="bubble">' + svg("route", 22) + "</span><h2>C'est prêt, " + esc(p.prenom || "") + "</h2>" +
          '<p class="sub">Ton parcours t\'attend.</p><a class="btn" href="parcours.html">Voir mon parcours</a></section>') +
        blocsProfil(p) +
        '<section class="glass card"><div class="section-head"><h2>Ton inscription</h2><button type="button" class="btn btn--ghost btn--sm" data-modifier>Modifier</button></div>' + recap(m.profil) + "</section>" +
        piedCompte();
      $("[data-modifier]").addEventListener("click", async function () {
        await c.from("profils").update({ etape: etapesDe(m.profil)[0] }).eq("id", m.profil.id);
        afficher();
      });
    }
    function ecranNouveauMotDePasse() {
      root.innerHTML = '<section class="glass card auth"><h2>Choisis un nouveau mot de passe</h2>' +
        '<form id="form-mdp" class="stack">' + champ("Nouveau mot de passe * <span class=\"muted\">(8 caractères minimum)</span>", '<input name="password" type="password" required minlength="8" autocomplete="new-password">') +
        '<p class="form-error" role="alert" id="mdp-erreur"></p><button type="submit" class="btn btn--full">Enregistrer</button></form></section>';
      $("#form-mdp").addEventListener("submit", async function (e) {
        e.preventDefault();
        var f = e.target;
        if (!f.checkValidity()) { f.reportValidity(); return; }
        var r = await c.auth.updateUser({ password: f.password.value });
        if (r.error) { $("#mdp-erreur").textContent = "Ça n'a pas marché : le lien a peut-être expiré. Redemande un lien."; return; }
        recuperation = false;
        history.replaceState(null, "", window.location.pathname);
        toast("Mot de passe modifié.");
        afficher();
      });
    }
    function blocsProfil(p) {
      var cp = completion(p), html = "";
      if (veutLogement(p) && p.statut_recherche !== "logé" && p.etape === "en attente") { html += '<section class="glass card quand" data-quand hidden></section>'; setTimeout(function () { poserQuand(p, true); }, 0); }
      if (cp.pct < 100) html += '<section class="glass card jauge"><div class="section-head"><h2>Profil complété à ' + cp.pct + " %</h2></div>" +
        '<div class="jauge__barre" role="progressbar" aria-valuenow="' + cp.pct + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + cp.pct + '%"></span></div>' +
        '<div class="jauge__manque">' + cp.manque.map(function (x) {
          var motif = (x[0] === "parcours" && p.motif === "logement") || ((x[0] === "criteres" || x[0] === "dossier") && p.motif === "parcours") ? ' data-motif="les deux"' : "";
          return '<button type="button" class="pill-btn" data-completer="' + x[0] + '"' + motif + ">" + ico("plus") + esc(x[1]) + "</button>";
        }).join("") + "</div></section>";
      if (dossierIncomplet(p)) html += '<section class="glass card alerte-dossier"><div><strong>Ton dossier n\'est pas complet</strong><span class="muted">Les agences étudient d\'abord les dossiers complets : ajoute ta garantie et ton lien DossierFacile.</span></div>' +
        '<button type="button" class="btn btn--sm" data-completer="dossier">Compléter mon dossier</button></section>';
      if (p.parrain_code && p.statut_compte === "validé") {
        var lienP = "https://hive-student.fr/?parrain=" + p.parrain_code;
        html += '<section class="glass card parrainage"><div class="section-head"><h2>Recommande Hive</h2><span class="muted" data-filleuls></span></div>' +
          "<p>Partage ton lien à tes amis. Pour chaque ami qui trouve son logement grâce à Hive, tu reçois <strong>50&nbsp;€</strong>, plus <strong>10&nbsp;%</strong> des autres revenus que Hive tire de ses services pour lui.</p>" +
          '<div class="parrainage__lien"><input readonly value="' + esc(lienP) + '" aria-label="Ton lien de parrainage" data-lien-parrain>' +
          '<button type="button" class="btn btn--sm" data-copier-lien>Copier</button>' + (navigator.share ? '<button type="button" class="btn btn--ghost btn--sm" data-partager-lien>Partager</button>' : "") + "</div>" +
          '<p class="help">Ton ami peut aussi indiquer ton email à son inscription. Conditions dans les <a href="cgu.html#parrainage">conditions d\'utilisation</a>.</p></section>';
        setTimeout(function () { var c0 = sb(); if (c0) c0.rpc("mes_filleuls").then(function (r) { var n = r && r.data && r.data[0]; var el = $("[data-filleuls]"); if (n && el) el.textContent = n.inscrits + " inscrit(s) · " + n.loges + " logé(s)"; }); }, 0);
      }
      html += '<section class="glass card"><label class="check-line"><input type="checkbox" data-mails-ok' + (p.mails_ok === false ? "" : " checked") + "><span>Recevoir les conseils de Hive par mail (quand chercher ton logement, rappels)</span></label>" +
        '<p class="help">Les mails liés à tes candidatures restent envoyés.</p></section>';
      if (p.motif === "parcours") html += '<section class="glass card incitation"><div><strong>Tu cherches aussi un logement ?</strong><span class="muted">1 minute pour indiquer tes critères et accéder aux annonces vérifiées.</span></div>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-completer="criteres" data-motif="les deux">Ajouter mes critères</button></section>';
      if (p.motif === "logement") html += '<section class="glass card incitation"><div><strong>Prépare aussi ton parcours</strong><span class="muted">2 minutes pour recevoir des stages et des formations adaptés à ton métier visé.</span></div>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-completer="parcours" data-motif="les deux">Préparer mon parcours</button></section>';
      return html;
    }
    function piedCompte(profil) {
      return '<div class="compte-pied"><button type="button" class="link-btn link-btn--dark" data-deconnexion>Me déconnecter</button>' +
        (profil ? '<button type="button" class="link-btn link-btn--danger" data-supprimer>Supprimer mon compte</button>' : "") + "</div>";
    }
    var dlgC = document.createElement("dialog");
    dlgC.className = "dialog";
    document.body.appendChild(dlgC);
    function fermerC() { if (dlgC.close) dlgC.close(); else dlgC.removeAttribute("open"); }
    function ouvrirC(html) { dlgC.innerHTML = html; if (dlgC.showModal) dlgC.showModal(); else dlgC.setAttribute("open", ""); }
    dlgC.addEventListener("click", function (e) { if (e.target === dlgC || e.target.closest("[data-fermer]")) fermerC(); });
    function teteDlg(eyebrow, titre) {
      return '<div class="dialog__head"><div><div class="eyebrow">' + esc(eyebrow) + "</div><h2>" + esc(titre) + "</h2></div>" +
        '<button type="button" class="icon-btn" data-fermer aria-label="Fermer">' + svg("close", 18) + "</button></div>";
    }
    function ouvrirSuppression() {
      ouvrirC('<form class="dialog__inner" id="form-suppr">' + teteDlg("Mon compte", "Supprimer mon compte ?") +
        '<p class="sub">Ton compte sera désactivé tout de suite : tu ne verras plus les annonces et tes candidatures en cours seront arrêtées. L\'équipe Hive supprime ensuite tes données.</p>' +
        '<div class="pack__actions"><button type="submit" class="btn btn--danger">Oui, supprimer mon compte</button><button type="button" class="btn btn--ghost" data-fermer>Annuler</button></div></form>');
    }
    dlgC.addEventListener("submit", async function (e) {
      e.preventDefault();
      var f = e.target, btn = f.querySelector('[type="submit"]');
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var m = await moi();
      btn.disabled = true;
      if (f.id === "form-suppr") {
        var u = await c.from("profils").update({ statut_compte: "archivé" }).eq("id", m.profil.id);
        if (u.error) { btn.disabled = false; toast("Ça n'a pas marché. Réessaie ou écris à " + D.contact + "."); return; }
        track("suppression_demandee");
        fermerC();
        CTX = null;
        afficher();
      }
    });
    function ecranMessage(titre, texte) {
      root.innerHTML = '<section class="glass card"><h2>' + titre + '</h2><p class="sub">' + texte + "</p></section>" +
        '<div class="compte-pied"><button type="button" class="link-btn link-btn--dark" data-deconnexion>Me déconnecter</button></div>';
    }

    var MAX_CANDS = 5;
    async function monEspace(m) {
      var p = m.profil;
      var res = await Promise.all([
        c.from("candidatures").select("id, type, statut, created_at, logements(id, titre, arrondissement, prix)").eq("user_id", p.id).order("created_at", { ascending: false }),
        c.from("propositions").select("id, reponse").eq("user_id", p.id).is("reponse", null)
      ]);
      var cands = res[0].data || [], props = res[1].data || [];
      root.innerHTML =
        '<section class="glass card"><div class="section-head"><h2>Bonjour ' + esc(p.prenom || "") + '</h2><a class="btn btn--sm" href="index.html">Voir les logements</a></div>' +
        (props.length ? '<p class="target">' + ico("spark") + "<span>" + props.length + (props.length > 1 ? " propositions de Hive t'attendent" : " proposition de Hive t'attend") + ' : <a href="index.html">réponds oui ou non</a>.</span></p>' : "") +
        '<fieldset class="choices"><legend>Ton statut</legend><div class="pills">' +
        [["je recherche", "Je cherche"], ["en veille", "Je regarde s'il y a mieux"], ["logé", "Je ne cherche pas"]].map(function (o) {
          return '<button type="button" class="pill-btn" data-statut="' + o[0] + '" aria-pressed="' + (p.statut_recherche === o[0]) + '">' + o[1] + "</button>";
        }).join("") + "</div></fieldset></section>" +
        blocsProfil(p) +
        '<section class="glass card" id="mes-candidatures"><div class="section-head"><h2>Mes candidatures</h2>' + (cands.length ? '<span class="muted">' + cands.length + "</span>" : "") + "</div>" +
        (cands.length ? '<div class="cand-list">' + cands.map(function (x, i) {
          var l = x.logements || {};
          return '<a class="cand' + (i >= MAX_CANDS ? " is-replie" : "") + '"' + (i >= MAX_CANDS ? " data-plus" : "") + ' href="logement.html?id=' + esc(l.id || "") + '"><span><strong>' + esc(l.titre || "Logement") + '</strong><span class="muted">' + esc((l.arrondissement || "") + " · " + (x.type === "visite" ? "Demande de visite" : "Candidature") + " du " + new Date(x.created_at).toLocaleDateString("fr-FR")) + "</span></span>" +
            '<span class="tag' + (x.statut === "acceptée" ? " tag--fill" : "") + '">' + esc(x.statut) + "</span></a>";
        }).join("") + "</div>" +
        (cands.length > MAX_CANDS ? '<button type="button" class="voir-plus" data-voir-plus aria-expanded="false" aria-controls="mes-candidatures">Voir +</button>' : "")
        : '<p class="sub">Pas encore de candidature. <a href="index.html">Voir les logements</a></p>') + "</section>" +
        '<section class="glass card"><div class="section-head"><h2>Mon profil</h2><button type="button" class="btn btn--ghost btn--sm" data-edit="infos">Modifier mes infos</button></div>' + recap(p) +
        '<div class="pack__actions"><button type="button" class="btn btn--ghost btn--sm" data-edit="criteres">Modifier mes critères</button><button type="button" class="btn btn--ghost btn--sm" data-edit="dossier">Modifier mon dossier</button><button type="button" class="btn btn--ghost btn--sm" data-edit="parcours">Modifier mon parcours</button></div></section>' +
        '<div id="edition"></div>' +
        piedCompte(true);
      var voirPlus = root.querySelector("[data-voir-plus]");
      if (voirPlus) voirPlus.addEventListener("click", function () {
        var ouvert = voirPlus.getAttribute("aria-expanded") !== "true";
        root.querySelectorAll("#mes-candidatures [data-plus]").forEach(function (a) { a.classList.toggle("is-replie", !ouvert); });
        voirPlus.setAttribute("aria-expanded", String(ouvert));
        voirPlus.textContent = ouvert ? "Voir −" : "Voir +";
      });
      root.querySelector("[data-statut]").parentNode.addEventListener("click", async function (e) {
        var b = e.target.closest("[data-statut]");
        if (!b) return;
        var v = b.getAttribute("data-statut");
        var u = await c.from("profils").update({ statut_recherche: v }).eq("id", p.id);
        if (u.error) { toast("Ça n'a pas marché. Réessaie."); return; }
        p.statut_recherche = v;
        $$("[data-statut]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        toast("Statut mis à jour.");
        track("statut_" + v.replace(" ", "_"));
      });
      function editer(et, motif) {
        var corps = et === "infos" ? formBienvenue(p, false) : (et === "criteres" ? formCriteres(p) : (et === "dossier" ? formDossier(p) : formParcours(p)));
        $("#edition").innerHTML = '<section class="glass card"><h2>' + { infos: "Mes infos", criteres: "Mes critères", dossier: "Mon dossier", parcours: "Mon parcours" }[et] + "</h2>" +
          '<form id="form-etape" class="stack" novalidate>' + corps + '<p class="form-error" role="alert" id="etape-erreur"></p>' +
          '<div class="pack__actions"><button type="submit" class="btn">Enregistrer</button></div></form></section>';
        brancherFormulaire(m, { etape: et, motif: motif || null });
        $("#edition").scrollIntoView({ behavior: "smooth", block: "start" });
      }
      $$("[data-edit]", root).forEach(function (bt) {
        bt.addEventListener("click", function () { editer(bt.getAttribute("data-edit"), bt.getAttribute("data-motif")); });
      });
      if (AJOUT === "logement" && p.motif === "parcours") { AJOUT = null; editer("criteres", "les deux"); }
    }

    root.addEventListener("change", async function (e) {
      var mo = e.target.closest("[data-mails-ok]");
      if (!mo) return;
      var cx = await moi();
      var u = cx.profil ? await c.from("profils").update({ mails_ok: mo.checked }).eq("id", cx.profil.id) : { error: { message: "pas connecté" } };
      if (u.error) { mo.checked = !mo.checked; toast("Ça n'a pas marché : " + u.error.message); return; }
      toast(mo.checked ? "C'est noté : Hive t'enverra ses conseils." : "C'est noté : plus de conseils par mail.");
    });
    root.addEventListener("click", async function (e) {
      if (e.target.closest("[data-copier-lien]")) {
        var li = $("[data-lien-parrain]");
        try { await navigator.clipboard.writeText(li.value); } catch (er) { li.select(); document.execCommand("copy"); }
        toast("Lien copié."); track("parrainage_copie"); return;
      }
      if (e.target.closest("[data-partager-lien]")) {
        try { await navigator.share({ title: "Hive", text: "Je cherche mon logement étudiant et prépare mon parcours avec Hive, c'est gratuit :", url: $("[data-lien-parrain]").value }); track("parrainage_partage"); } catch (er) { /* annulé */ }
        return;
      }
      if (e.target.closest("[data-deconnexion]")) {
        await c.auth.signOut();
        CTX = null;
        toast("Tu es déconnecté·e.");
        afficher();
      }
      if (e.target.closest("[data-supprimer]")) ouvrirSuppression();
      var comp = e.target.closest("[data-completer]");
      if (comp) {
        var mm = await moi(), quoi = comp.getAttribute("data-completer"), mot = comp.getAttribute("data-motif");
        if (mm.profil.statut_compte === "validé") {
          var ed = root.querySelector('[data-edit="' + quoi + '"]');
          if (ed) { if (mot) ed.setAttribute("data-motif", mot); ed.click(); if (mot) ed.removeAttribute("data-motif"); }
          return;
        }
        var maj = { etape: quoi === "infos" ? "criteres" : quoi };
        if (quoi === "infos") maj.motif = null;
        if (mot) maj.motif = mot;
        await c.from("profils").update(maj).eq("id", mm.profil.id);
        afficher();
      }
    });
    afficher();
    // Membres de l'équipe : accès direct à l'espace Hive
    c.rpc("est_admin").then(function (r) {
      var head = $(".page-head");
      if (r && r.data === true && head && !$("[data-lien-admin]")) {
        head.insertAdjacentHTML("beforeend", '<a class="btn btn--ghost btn--sm" data-lien-admin href="admin.html">Espace Hive</a>');
      }
    });
  }

  /* ---------- Espace Hive : comptes, logements proposés, campus, candidatures ---------- */
  async function pageAdmin(ctx) {
    var c = sb();
    var root = $("#admin");
    ctx = ctx || await contexte();
    var m = ctx.m;
    if (!m.session) { root.innerHTML = '<p class="empty glass">Connecte-toi d\'abord. <a href="compte.html">Me connecter</a></p>'; return; }
    if (!ctx.admin) { root.innerHTML = '<p class="empty glass">Espace réservé à l\'équipe Hive.</p>'; return; }
    var LIB_SOURCE = { proprietaire: "Propriétaire", agence: "Agence", eleve: "Étudiant qui part", contact: "Propriétaire ou agence" };
    function dateFr(d) { return d ? new Date(String(d).length === 10 ? d + "T12:00:00" : d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }) : ""; }
    function dl(lignes) {
      return '<dl class="costs costs--admin">' + lignes.filter(function (x) { return x[1] !== null && x[1] !== undefined && x[1] !== ""; }).map(function (x) {
        return "<div><dt>" + esc(x[0]) + "</dt><dd>" + (x[2] ? x[1] : esc(x[1])) + "</dd></div>";
      }).join("") + "</dl>";
    }
    function lien(url, txt) { return '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(txt) + "</a>"; }
    var triCourant = [];

    var campusAdmin = [];
    var filtreSuivi = "", triEleves = "inscription";
    async function charger() {
      await lireSeuils();
      var res = await Promise.all([
        c.from("profils").select("*").order("created_at", { ascending: false }),
        c.from("candidatures").select("*, profils(prenom, nom, email, telephone, dossier_lien), logements(titre, agence)").order("created_at", { ascending: false }),
        c.from("logements").select("id, titre, prix, arrondissement").order("prix"),
        c.from("propositions").select("*, profils(prenom, nom), logements(titre)").order("created_at", { ascending: false }),
        c.from("logements_proposes").select("*").order("created_at", { ascending: false }),
        c.from("campus").select("*").order("created_at", { ascending: false }),
        c.from("interets").select("rubrique"),
        c.from("clics_liens").select("type, libelle, url"),
        c.from("signalements").select("*").order("created_at", { ascending: false }),
        c.from("parcours_elements").select("*").order("created_at")
      ]);
      var profils = res[0].data || [], cands = res[1].data || [], logs = res[2].data || [], props = res[3].data || [];
      var offres = res[4].data || [], campus = res[5].data || [], clics = res[6].data || [], sortants = res[7].data || [], signaux = res[8].data || [];
      campusAdmin = campus;
      var elementsDe = {};
      (res[9].data || []).forEach(function (x) { (elementsDe[x.user_id] = elementsDe[x.user_id] || []).push(x); });
      var signauxNouv = signaux.filter(function (x) { return x.statut === "nouveau"; });
      var campusDe = {};
      campus.forEach(function (x) { campusDe[x.id] = x; });
      var attente = profils.filter(function (p) { return p.statut_compte === "en attente" && p.etape === "en attente" && !p.est_test; });
      var nonTermines = profils.filter(function (p) { return p.statut_compte === "en attente" && p.etape !== "en attente" && !p.est_test; });
      var valides = profils.filter(function (p) { return p.statut_compte === "validé"; });
      var archives = profils.filter(function (p) { return p.statut_compte === "archivé"; });
      var actifs = profils.filter(function (p) { return p.statut_compte !== "archivé"; });
      /* Comptes de test (19/12) : listés mais exclus des compteurs et des sources (le compte admin en est un) */
      var reels = actifs.filter(function (p) { return !p.est_test; });
      var profilDe = {};
      profils.forEach(function (p) { profilDe[p.id] = p; });
      var offresNouv = offres.filter(function (o) { return o.statut === "nouveau"; });
      var campusProp = campus.filter(function (x) { return x.statut === "proposé"; });
      var sansAutour = campus.filter(function (x) { return x.statut === "validé" && x.lat != null && !(x.autour && x.autour.length); });
      var candsNouv = cands.filter(function (x) { return x.statut === "envoyée"; });
      var nom = function (p) { return ((p.prenom || "") + " " + (p.nom || "")).trim() || p.email; };
      var nbClics = { marche: 0, investir: 0, appartement: 0 };
      clics.forEach(function (x) { nbClics[x.rubrique] = (nbClics[x.rubrique] || 0) + 1; });
      function chip(n, txt, ancre) { return '<a class="stat-chip' + (n ? " is-on" : "") + '" href="#' + ancre + '"><b>' + n + "</b>" + esc(txt) + "</a>"; }
      /* Origine d'un inscrit (07/12) : pub ou lien tracké (UTM), sinon site d'origine, sinon accès direct ; vide avant le 07/12 */
      function origineCle(p) {
        if (p.utm_source) return [p.utm_source, p.utm_medium, p.utm_campaign].filter(Boolean).join(" · ");
        if (p.origine_referent) return "Lien depuis " + p.origine_referent;
        return p.origine_le ? "Accès direct" : "";
      }
      function origineTexte(p) {
        var k = origineCle(p);
        return k ? k + (p.utm_content ? " (" + p.utm_content + ")" : "") + (p.origine_page ? " · arrivé·e sur " + p.origine_page : "") : "";
      }
      function fiche(p) {
        var cp = campusDe[p.campus_id];
        return dl([
          ["Email", p.email], ["Téléphone", p.telephone], ["Programme", p.programme], ["Campus", cp ? cp.nom + (cp.statut === "proposé" ? " (à valider)" : "") : ""],
          ["Recherche", p.statut_recherche + (p.ameliorations && p.ameliorations.length ? " (" + p.ameliorations.join(", ") + ")" : "")],
          ["Budget max", p.budget_max ? p.budget_max + " € CC" : ""], ["Surface min", p.surface_min ? p.surface_min + " m²" : ""], ["Meublé", p.meuble],
          ["Entrée", dateFr(p.date_entree)], ["Durée", p.duree], ["Quartiers", p.quartiers],
          ["Garantie", (p.garantie || "") + (p.visale_visa ? " · visa " + p.visale_visa : "")], ["Première location", p.premiere_location ? "Oui" : "Non"],
          ["DossierFacile", p.dossier_lien ? lien(p.dossier_lien, "Ouvrir le dossier") : "", true],
          ["Métier visé", p.metier_vise], ["Saisi à l'inscription", p.metier_autre && p.metier_autre !== p.metier_vise ? p.metier_autre + " (rattaché par l'équipe)" : ""], ["Année actuelle", ({ L3: "L3", M1: "M1", C1: "Césure P1", C2: "Césure P2", M2: "M2", diplome: "Diplômé·e" })[p.annee_actuelle] || ""], ["Stage signé", p.stage_debut ? [p.stage_entreprise, p.stage_lieu, "dès le " + dateFr(p.stage_debut)].filter(Boolean).join(" · ") : ""],
          ["Zone de recherche", p.zone_type === "stage" ? "Autour du stage · " + (p.zone_rayon_km || 12) + " km" : (p.zone_type === "autre" ? (p.zone_label || "Autre endroit") + " · " + (p.zone_rayon_km || 12) + " km" : (p.zone_rayon_km ? "Campus · " + p.zone_rayon_km + " km" : ""))],
          ["Rappel hebdo", p.rappel_hebdo ? "Activé" : ""], ["LinkedIn", p.linkedin_url ? lien(p.linkedin_url, "Profil LinkedIn") : "", true], ["Objectif", p.objectif],
          ["Ce qui l'amène", ({ logement: "Logement", parcours: "Parcours", "les deux": "Logement et parcours" })[p.motif] || ""],
          ["Arrivé·e par", origineTexte(p)], ["Connu par (déclaré)", p.connu_par],
          ["Recommandé par", p.parrain_id && profilDe[p.parrain_id] ? nom(profilDe[p.parrain_id]) + " (" + profilDe[p.parrain_id].email + ")" : (p.parrain_email ? p.parrain_email + " (pas de compte à cette adresse)" : "")],
          ["Mails de conseils", p.mails_ok === false ? "Refusés" : ""],
          ["Inscrit le", dateFr(p.created_at)], ["Validé le", dateFr(p.valide_le)], ["Statut", p.statut_compte + " · étape " + p.etape]
        ]);
      }

      /* Parcours de l'élève, tel qu'il le voit : historique par année, savoir-faire, options, actions, plan Explorer, difficultés */
      var NIV = (D.parcours && D.parcours.niveaux) || ["Haut", "Cible", "Sécurité"];
      var LIB_OPTION = { l3: "Stage de L3", p1: "Césure P1", p2: "Césure P2", fe: "Fin d'études", emploi: "Premier emploi" };
      function parcoursAdmin(p) {
        var els = elementsDe[p.id] || [], po = posteDe(p.metier_vise), cp = campusDe[p.campus_id], g = groupeEcole(cp);
        var difficultes = signaux.filter(function (x) { return x.user_id === p.id && x.type === "retour"; });
        if (!po && !els.length && !p.annee_actuelle && !difficultes.length) return "";
        var sp = statutPoste(po), tr = po ? trackPour(po.id, g) : null, h = "";
        var noms = tr ? (tr.savoirs || tr.manque || []).concat(SAVOIRS_COMMUNS) : SAVOIRS_COMMUNS;
        var sav = noms.map(function (n) { var e = els.filter(function (x) { return x.categorie === "savoir" && x.titre === n; })[0]; return { titre: n, statut: e ? e.statut : "a_travailler" }; });
        h += '<div class="tags-ligne">' + (po ? '<span class="tag' + (sp === "complet" ? " tag--fill" : "") + '">' + esc(STATUTS_POSTE[sp][0]) + "</span>" : (metierRenseigne(p.metier_vise) ? '<span class="tag tag--alerte">Parcours à créer</span>' : '<span class="tag">Métier non renseigné</span>')) +
          (p.annee_actuelle ? '<span class="tag">' + esc(libAnnee(p.annee_actuelle)) + "</span>" : "") + '<span class="tag">École : ' + esc(libGroupe(g)) + "</span></div>";
        if (po && p.annee_actuelle) {
          var av = avisObjectif(po, g, p.annee_actuelle, els, sav);
          h += '<p class="admin-parcours__avis"><strong>Avis Hive : ' + esc(av.niveau) + "</strong> · " + av.score + "/100</p>";
          if (avanceMeritee(av) && p.statut_compte === "validé") tr = trackPour(po.id, g, true);
        }
        var annees = ANNEES_PARCOURS.map(function (a) {
          var x = els.filter(function (e) { return a.periodes.indexOf(e.periode) !== -1 && e.categorie !== "savoir"; });
          if (!x.length) return "";
          return "<li><strong>" + esc(a.label) + "</strong><ul>" + x.map(function (e) {
            var cat = CATEGORIES[e.categorie] || { nom: e.categorie };
            return "<li>" + esc([e.sous_type || cat.nom, e.titre, e.structure, e.categorie === "networking" && e.personnes ? e.personnes + " personne(s)" : ""].filter(Boolean).join(" · ")) +
              (e.detail ? ' <span class="muted">« ' + esc(e.detail) + " »</span>" : "") + "</li>";
          }).join("") + "</ul></li>";
        }).join("");
        h += "<h4>Ce qu'il a fait</h4>" + (annees ? '<ul class="admin-parcours__annees">' + annees + "</ul>" : '<p class="muted">Rien d\'enregistré pour l\'instant.</p>');
        var maitrise = sav.filter(function (x) { return x.statut === "maitrise"; }), enCours = sav.filter(function (x) { return x.statut === "en_cours"; });
        h += "<h4>Savoir-faire</h4><p>" + maitrise.length + " maîtrisé(s) sur " + sav.length + (maitrise.length ? " : " + esc(maitrise.map(function (x) { return x.titre; }).join(", ")) : "") +
          (enCours.length ? '<br><span class="muted">En cours : ' + esc(enCours.map(function (x) { return x.titre; }).join(", ")) + "</span>" : "") + "</p>";
        /* Choix gardés par poste et par intitulé depuis le 02/12 (avant : clé « ma » et position dans la liste) */
        var pc = p.parcours_choix || {}, ch = Object.assign({}, po && po.famille.fonctionnel ? pc.ma || {} : {}, po ? pc[po.id] || {} : {});
        var aExp = els.some(function (e) { return e.categorie === "stage"; });
        function libChoix(k) {
          if (typeof ch[k] === "string") return ch[k];
          var av0 = tr && (tr.optionsAvant || tr.options) && (tr.optionsAvant || tr.options)[k], l = av0 && (Array.isArray(av0) ? av0 : (aExp ? av0.avecExp : av0.sansExp));
          return l && l[ch[k]] ? l[ch[k]][0] : (NIV[ch[k]] || "?");
        }
        var opts = Object.keys(LIB_OPTION).filter(function (k) { return ch[k] !== undefined; }).map(function (k) { return LIB_OPTION[k] + " : " + libChoix(k); });
        h += "<h4>Options choisies</h4><p>" + (opts.length ? esc(opts.join(" · ")) : '<span class="muted">Options par défaut (Cible partout, objectif conseillé dès qu\'il est réaliste)</span>') + "</p>";
        if (tr && tr.realiste) h += '<p class="help">Objectif conseillé dès : ' + esc(LIB_OPTION[tr.realiste]) + (tr.avance ? " (avancé d'une période : avis « Réaliste »)" : "") + ".</p>";
        var af = Array.isArray(p.parcours_a_faire) ? p.parcours_a_faire : [];
        h += "<h4>Ses 3 actions du moment</h4>" + (af.length ? "<ol>" + af.slice(0, 3).map(function (x) { return "<li>" + esc(x.titre) + (x.quand ? ' <span class="muted">· ' + esc(x.quand) + "</span>" : "") + "</li>"; }).join("") + "</ol>" +
          '<p class="help">Calculées à sa dernière visite sur Mon parcours' + (p.rappel_hebdo ? " ; reprises dans son mail du lundi" : "") + ".</p>" : '<p class="muted">Pas encore calculées (il n\'a pas ouvert Mon parcours depuis la mise à jour).</p>');
        var plan = Array.isArray(p.explorer_plan) ? p.explorer_plan : [];
        if (plan.length) h += "<h4>Plan Explorer</h4><ul>" + plan.map(function (id) {
          var it = D.catalogue.filter(function (x) { return x.id === id; })[0];
          return "<li>" + esc(it ? it.titre : "Ressource de la base théorique") + "</li>";
        }).join("") + "</ul>";
        if (difficultes.length) h += "<h4>Difficultés signalées</h4><ul>" + difficultes.map(function (x) {
          return "<li><strong>" + esc(x.element || "") + "</strong> · " + esc(dateFr(x.created_at)) + ' · <span class="muted">' + esc(x.statut) + "</span><br>« " + esc(x.message) + " »</li>";
        }).join("") + "</ul>" + (p.email ? '<a class="btn btn--ghost btn--sm" href="mailto:' + esc(p.email) + '?subject=' + encodeURIComponent("Ton parcours Hive") + '">Lui répondre</a>' : "");
        var li = p.linkedin_data;
        if (li) h += "<h4>Profil LinkedIn (lu le " + esc(dateFr(p.linkedin_lu_le)) + ")</h4>" + (li.titre ? "<p>" + esc(li.titre) + (li.lieu ? " · " + esc(li.lieu) : "") + "</p>" : "") +
          ((li.experiences || []).length ? "<ul>" + li.experiences.map(function (e) { return "<li>" + esc([e.poste, e.entreprise, e.duree, e.debut].filter(Boolean).join(" · ")) + "</li>"; }).join("") + "</ul>" : "") +
          ((li.formations || []).length ? '<p class="muted">Formations : ' + esc(li.formations.map(function (f) { return [f.ecole, f.diplome, f.fin].filter(Boolean).join(" "); }).join(" ; ")) + "</p>" : "") +
          ((li.certifications || []).length ? '<p class="muted">Certifications : ' + esc(li.certifications.map(function (x) { return x.nom; }).join(", ")) + "</p>" : "") +
          ((li.competences || []).length ? '<p class="muted">Compétences : ' + esc(li.competences.join(", ")) + "</p>" : "");
        else if (p.linkedin_etat) h += '<p class="muted">LinkedIn : ' + esc(p.linkedin_etat) + "</p>";
        return '<div class="admin-parcours"><h3>Parcours</h3>' + h + "</div>";
      }

      /* Métiers saisis dans « Autre » : à rattacher à un poste de la base, ou à créer (tri du lundi) */
      var aTrier = {};
      actifs.forEach(function (p) {
        if (!metierRenseigne(p.metier_vise) || posteDe(p.metier_vise)) return;
        var k = norm(p.metier_vise).trim();
        (aTrier[k] = aTrier[k] || { libelle: p.metier_vise, eleves: [] }).eleves.push(p);
      });
      var groupesTri = Object.keys(aTrier).map(function (k) { return aTrier[k]; }).sort(function (a, b) { return b.eleves.length - a.eleves.length || a.libelle.localeCompare(b.libelle); });
      var optionsPostes = CARR.familles.map(function (f) {
        return '<optgroup label="' + esc(f.nom) + '">' + f.postes.map(function (x) { return '<option value="' + esc(x[0]) + '">' + esc(x[1]) + "</option>"; }).join("") + "</optgroup>";
      }).join("");

      /* Suivi de recherche, posé par l'équipe dans la fiche */
      function suiviForm(p) {
        return '<form class="suivi-form" data-suivi="' + p.id + '"><div class="form-grid">' +
          champ("Suivi", '<select name="suivi_statut"><option value="">Automatique (selon la date d\'entrée)</option><option value="logé"' + (p.suivi_statut === "logé" ? " selected" : "") + '>Logé</option><option value="perdu"' + (p.suivi_statut === "perdu" ? " selected" : "") + ">Perdu</option></select>") +
          champ("Prochaine relance", '<input type="date" name="relance_le"' + (p.relance_le ? ' value="' + esc(p.relance_le) + '"' : "") + ">") + "</div>" +
          champ("Raison (logé où, ou pourquoi perdu)", '<input name="suivi_raison" maxlength="300"' + (p.suivi_raison ? ' value="' + esc(p.suivi_raison) + '"' : "") + ' placeholder="Ex. logé par une agence trouvée seul, a abandonné son stage">') +
          '<label class="check-line"><input type="checkbox" name="suivi_par_hive"' + (p.suivi_par_hive ? " checked" : "") + "><span>Logé grâce à Hive (compte pour le parrainage)</span></label>" +
          '<label class="check-line"><input type="checkbox" name="est_test"' + (p.est_test ? " checked" : "") + "><span>Compte de test (exclu des compteurs)</span></label>" +
          '<button type="submit" class="btn btn--sm">Enregistrer le suivi</button></form>';
      }
      /* Parrainage (19/12) : 50 € par filleul logé grâce à Hive, plus 10 % des autres revenus liés au filleul (à calculer à la main) */
      function parrainageAdmin() {
        var parrains = {};
        profils.forEach(function (p) { if (p.parrain_id) (parrains[p.parrain_id] = parrains[p.parrain_id] || []).push(p); });
        var ids = Object.keys(parrains);
        return '<section class="glass card" id="parrainage"><div class="section-head"><h2>Parrainage</h2><span class="muted">' + ids.length + "</span></div>" +
          '<p class="help">50 € pour chaque filleul logé grâce à Hive (case dans sa fiche), et 10 % des autres revenus que Hive tire de ce filleul : ces revenus ne sont pas dans la base, à calculer à la main.</p>' +
          (ids.length ? ids.map(function (id) {
            var pa = profilDe[id] || {}, f = parrains[id], loges = f.filter(function (x) { return x.suivi_statut === "logé" && x.suivi_par_hive; });
            return '<article class="admin-row admin-row--col"><div><strong>' + esc(pa.email ? nom(pa) : "Compte supprimé") + '</strong><span class="muted">' + esc((pa.email || "") + " · code " + (pa.parrain_code || "")) + "</span>" +
              '<span class="muted">' + f.length + " filleul(s) : " + esc(f.map(function (x) { return nom(x) + (x.suivi_statut === "logé" && x.suivi_par_hive ? " (logé grâce à Hive)" : ""); }).join(", ")) + "</span></div>" +
              '<span class="tag' + (loges.length ? " tag--fill" : "") + '">' + (loges.length * 50) + " € à verser</span></article>";
          }).join("") : '<p class="sub">Aucun filleul pour l\'instant.</p>') + "</section>";
      }
      triCourant = groupesTri;
      root.innerHTML =
        '<div class="stat-chips">' + chip(attente.length, " compte(s) à valider", "a-valider") + chip(nonTermines.length, " inscription(s) non terminée(s)", "eleves") + chip(candsNouv.length, " candidature(s) nouvelle(s)", "candidatures") +
        chip(offresNouv.length, " logement(s) proposé(s)", "offres") + chip(campusProp.length, " campus à valider", "campus") + chip(archives.length, " demande(s) de suppression", "suppressions") + chip(signauxNouv.length, " signalement(s) à traiter", "signalements") + chip(groupesTri.length, " métier(s) à trier", "metiers") + "</div>" +

        '<section class="glass card" id="a-valider"><div class="section-head"><h2>Comptes à valider</h2><span class="muted">' + attente.length + "</span></div>" +
        (attente.length ? attente.map(function (p) {
          var pvA = posteDe(p.metier_vise), nonListe = metierRenseigne(p.metier_vise) && !pvA;
          return '<article class="admin-row admin-row--col"><div><strong>' + esc(nom(p)) + '</strong><span class="muted">' + esc([p.email, p.programme, (campusDe[p.campus_id] || {}).nom].filter(Boolean).join(" · ")) + "</span>" +
            '<span class="tags-ligne"><span class="tag">' + esc(({ logement: "Logement", parcours: "Parcours", "les deux": "Logement et parcours" })[p.motif] || "Motif non précisé") + "</span>" +
            (nonListe ? '<span class="tag tag--alerte">Parcours à créer : ' + esc(p.metier_vise) + "</span>" : (pvA && statutPoste(pvA) !== "complet" ? '<span class="tag">Parcours ' + (statutPoste(pvA) === "relu" ? "relu" : "théorique") + "</span>" : "")) + (dossierIncomplet(p) ? '<span class="tag tag--alerte">Dossier incomplet</span>' : "") + "</span></div>" +
            '<details><summary>Voir la fiche complète</summary>' + fiche(p) + "</details>" +
            '<div class="pack__actions"><button type="button" class="btn btn--sm" data-valider="' + p.id + '">Valider</button><button type="button" class="btn btn--ghost btn--sm" data-refuser="' + p.id + '">Refuser</button></div></article>';
        }).join("") : '<p class="sub">Aucun compte en attente.</p>') +
        '<p class="help">En validant, l\'élève reçoit automatiquement le mail « Ton compte Hive est validé ».</p></section>' +

        '<section class="glass card" id="offres"><div class="section-head"><h2>Logements proposés</h2><span class="muted">' + offres.length + "</span></div>" +
        '<p class="help">Propriétaires et agences (page « Proposer un logement ») et étudiants qui quittent leur logement.</p>' +
        (offres.length ? offres.map(function (o) {
          return '<article class="admin-row admin-row--col"><div><strong>' + esc(LIB_SOURCE[o.source] + " · " + [o.type, o.ville].filter(Boolean).join(", ")) + '</strong><span class="muted">' + esc([o.nom, o.agence, "reçu le " + dateFr(o.created_at)].filter(Boolean).join(" · ")) + "</span></div>" +
            '<details><summary>Détails</summary>' + dl([
              ["Contact", [o.email ? '<a href="mailto:' + esc(o.email) + '">' + esc(o.email) + "</a>" : "", o.telephone ? '<a href="tel:' + esc(o.telephone) + '">' + esc(o.telephone) + "</a>" : ""].filter(Boolean).join(" · "), true],
              ["Adresse", o.adresse], ["Surface", o.surface ? fr(o.surface).replace(",0", "") + " m²" : ""], ["Loyer CC", o.loyer_cc ? o.loyer_cc + " €/mois" : ""],
              ["Meublé", o.meuble], [o.source === "eleve" ? "Départ le" : "Disponible le", dateFr(o.dispo_le)],
              ["Propriétaire ou agence", o.contact_proprio], ["Accord pour être contacté", o.source === "eleve" ? (o.proprio_ok ? "Oui" : "Pas encore") : ""], ["Message", o.message]
            ]) + "</details>" +
            '<select data-statut-offre="' + o.id + '" aria-label="Statut">' + ["nouveau", "en cours", "traité", "écarté"].map(function (x) {
              return "<option" + (o.statut === x ? " selected" : "") + ">" + x + "</option>";
            }).join("") + "</select></article>";
        }).join("") : '<p class="sub">Rien pour l\'instant.</p>') + "</section>" +

        '<section class="glass card" id="campus"><div class="section-head"><h2>Campus à valider</h2><span class="muted">' + campusProp.length + "</span></div>" +
        (campusProp.length ? campusProp.map(function (x) {
          var eleve = profils.filter(function (p) { return p.id === x.propose_par; })[0];
          return '<article class="admin-row"><div><strong>' + esc(x.nom) + '</strong><span class="muted">' + esc([x.lieu, eleve ? "proposé par " + nom(eleve) : ""].filter(Boolean).join(" · ")) + "</span></div>" +
            '<div class="pack__actions"><button type="button" class="btn btn--sm" data-campus-ok="' + x.id + '">Valider</button><button type="button" class="btn btn--ghost btn--sm" data-campus-non="' + x.id + '">Refuser</button></div></article>';
        }).join("") : '<p class="sub">Aucun campus à valider.</p>') +
        (sansAutour.length ? '<div class="admin-row"><div><strong>« Autour du campus » à compléter</strong><span class="muted" data-autour-etat>' + sansAutour.length +
          (sansAutour.length > 1 ? " campus validés n'ont" : " campus validé n'a") + " pas encore d'encart (transports, bibliothèque, courses…), calculé depuis OpenStreetMap.</span></div>" +
          '<div class="pack__actions"><button type="button" class="btn btn--sm" data-autour-completer>Compléter</button></div></div>' : "") + "</section>" +

        '<section class="glass card" id="suppressions"><div class="section-head"><h2>Demandes de suppression</h2><span class="muted">' + archives.length + "</span></div>" +
        (archives.length ? archives.map(function (p) {
          return '<article class="admin-row"><div><strong>' + esc(nom(p)) + '</strong><span class="muted">' + esc(p.email + " · demandé le " + dateFr(p.suppression_demandee_le)) + "</span></div></article>";
        }).join("") + '<p class="help">Le compte est déjà désactivé. Pour effacer les données, supprimez l\'utilisateur dans Supabase (Authentication, Users) dans le mois qui suit la demande.</p>' : '<p class="sub">Aucune demande.</p>') + "</section>" +

        '<section class="glass card"><h2>Proposer un logement à un élève</h2><form id="form-prop" class="stack"><div class="form-grid">' +
        champ("Élève", '<select name="user_id" required><option value="">Choisir</option>' + valides.map(function (p) {
          return '<option value="' + p.id + '">' + esc(nom(p) + (p.budget_max ? " · ≤ " + p.budget_max + " €" : "") + " · " + (p.statut_recherche || "")) + "</option>";
        }).join("") + "</select>") +
        champ("Logement", '<select name="logement_id" required><option value="">Choisir</option>' + logs.map(function (l) {
          return '<option value="' + esc(l.id) + '">' + esc(l.titre + " · " + l.prix + " € · " + l.arrondissement) + "</option>";
        }).join("") + "</select>") + "</div>" +
        champ("Mot pour l'élève", '<input name="note" maxlength="500" placeholder="Ex. dans ton budget, à 10 min du métro">') +
        '<button type="submit" class="btn">Envoyer la proposition</button></form>' +
        (props.length ? '<div class="cand-list">' + props.map(function (x) {
          return '<div class="cand"><span><strong>' + esc((x.logements || {}).titre || "") + '</strong><span class="muted">' + esc(nom(x.profils || {})) + "</span></span>" +
            '<span class="tag' + (x.reponse === "oui" ? " tag--fill" : "") + '">' + esc(x.reponse ? x.reponse : "en attente") + "</span></div>";
        }).join("") + "</div>" : "") + "</section>" +

        '<section class="glass card" id="candidatures"><div class="section-head"><h2>Candidatures</h2><span class="muted">' + cands.length + "</span></div>" +
        (cands.length ? cands.map(function (x) {
          var p = x.profils || {};
          return '<article class="admin-row"><div><strong>' + esc((x.logements || {}).titre || "") + '</strong><span class="muted">' + esc((x.type === "visite" ? "Visite" : "Candidature") + " · " + nom(p) + " · " + (p.email || "") + (p.telephone ? " · " + p.telephone : "")) + "</span>" +
            (x.disponibilites ? '<span class="muted">Disponibilités : ' + esc(x.disponibilites) + "</span>" : "") +
            (x.message ? '<span class="muted">« ' + esc(x.message) + " »</span>" : "") +
            (p.dossier_lien ? '<span class="links"><a href="' + esc(p.dossier_lien) + '" target="_blank" rel="noopener">DossierFacile</a></span>' : "") + "</div>" +
            '<select data-statut-cand="' + x.id + '" aria-label="Statut">' + ["envoyée", "transmise", "visite prévue", "acceptée", "refusée"].map(function (s) {
              return "<option" + (x.statut === s ? " selected" : "") + ">" + s + "</option>";
            }).join("") + "</select></article>";
        }).join("") : '<p class="sub">Aucune candidature pour le moment.</p>') + "</section>" +

        '<section class="glass card" id="eleves"><div class="section-head"><h2>Élèves</h2><span class="muted">' + reels.length + "</span></div>" +
        '<p class="help">Statut de recherche calculé depuis la date d\'entrée (ou le début du stage) : En attente au-delà de ' + SEUILS.tot + " jours, Reprise de contact jusqu'à " + SEUILS.rouge + " jours, puis Période rouge et Date dépassée. Logé et Perdu se posent à la main dans la fiche.</p>" +
        '<div class="pills" role="group" aria-label="Filtrer par statut">' + [["", "Tous", reels.length]].concat(STATUTS_SUIVI.map(function (x) {
          return [x[0], x[1], reels.filter(function (p) { return statutSuivi(p) === x[0]; }).length];
        })).map(function (x) { return '<button type="button" class="pill-btn" data-filtre-suivi="' + x[0] + '" aria-pressed="' + (filtreSuivi === x[0]) + '">' + esc(x[1]) + " · " + x[2] + "</button>"; }).join("") + "</div>" +
        '<label class="sort">Trier par <select data-tri-eleves><option value="inscription"' + (triEleves === "inscription" ? " selected" : "") + '>Inscription la plus récente</option><option value="entree"' + (triEleves === "entree" ? " selected" : "") + ">Date d'entrée la plus proche</option><option value=\"relance\"" + (triEleves === "relance" ? " selected" : "") + ">Prochaine relance</option></select></label>" +
        (function () {
          var l = actifs.filter(function (p) { return !filtreSuivi || statutSuivi(p) === filtreSuivi; }).slice();
          if (triEleves === "entree") l.sort(function (a, b) { return (dateRecherche(a) || "9999").localeCompare(dateRecherche(b) || "9999"); });
          if (triEleves === "relance") l.sort(function (a, b) { return (a.relance_le || "9999").localeCompare(b.relance_le || "9999"); });
          if (!l.length) return '<p class="sub">Aucun élève' + (filtreSuivi ? " avec ce statut" : " inscrit") + ".</p>";
          return l.map(function (p) {
            var st = statutSuivi(p), lib = st ? STATUTS_SUIVI.filter(function (x) { return x[0] === st; })[0][1] : "", d = dateRecherche(p);
            var auj = aujourdhui(), relance = p.relance_le ? '<span class="tag' + (p.relance_le <= auj ? " tag--alerte" : "") + '">Relance ' + esc(dateFr(p.relance_le)) + "</span>" : "";
            return '<details class="eleve"><summary><span><strong>' + esc(nom(p)) + '</strong><span class="muted">' + esc([p.statut_compte, (campusDe[p.campus_id] || {}).nom, p.programme].filter(Boolean).join(" · ")) + "</span>" +
              '<span class="tags-ligne">' + (lib ? '<span class="tag' + (st === "rouge" || st === "depassee" ? " tag--alerte" : (st === "loge" ? " tag--fill" : "")) + '">' + esc(lib) + "</span>" : "") +
              (d ? '<span class="tag">Entrée ' + esc(dateFr(d)) + (st && st !== "loge" && st !== "perdu" ? " · J-" + joursAvant(d) : "") + "</span>" : "") + relance + (p.est_test ? '<span class="tag">Compte de test</span>' : "") +
              (p.statut_compte === "en attente" && p.etape !== "en attente" ? '<span class="tag tag--alerte">Inscription non terminée (étape ' + esc(({ bienvenue: "présentation", criteres: "critères", dossier: "dossier", parcours: "parcours" })[p.etape] || p.etape || "?") + ")</span>" : "") + "</span></span></summary>" +
              suiviForm(p) + fiche(p) + parcoursAdmin(p) + "</details>";
          }).join("");
        })() + "</section>" +
        parrainageAdmin() +

        (function () {
          /* Sources des inscriptions (07/12) : à reporter dans l'onglet Campagnes du CRM */
          var parSource = {}, parDeclare = {};
          reels.forEach(function (p) {
            var k = origineCle(p) || "Inconnue (inscrit·e avant le 07/12)";
            parSource[k] = (parSource[k] || 0) + 1;
            if (p.connu_par) parDeclare[p.connu_par] = (parDeclare[p.connu_par] || 0) + 1;
          });
          function tri(o) { return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }).map(function (k) { return [k, String(o[k]) + " inscrit·e(s)"]; }); }
          return '<section class="glass card" id="sources"><div class="section-head"><h2>Sources des inscriptions</h2></div>' +
            '<p class="sub">Premier contact de chaque élève : la pub ou le lien tracké (source · support · campagne), sinon le site d\'où il venait. Puis ce qu\'il a répondu à « Comment as-tu connu Hive ? ».</p>' +
            (reels.length ? dl(tri(parSource)) + (Object.keys(parDeclare).length ? "<h3>Réponses à « Comment as-tu connu Hive ? »</h3>" + dl(tri(parDeclare)) : "") : '<p class="sub">Aucun élève inscrit.</p>') + "</section>";
        })() +

        '<section class="glass card" id="metiers"><div class="section-head"><h2>Métiers à trier</h2><span class="muted">' + groupesTri.length + "</span></div>" +
        '<p class="help">Métiers saisis dans « Autre », du plus demandé au moins demandé. Tri du lundi : rattacher à un poste proche (l\'élève voit aussitôt ce parcours, sa saisie reste dans sa fiche), ou noter le métier à créer dans la base.</p>' +
        (groupesTri.length ? groupesTri.map(function (gx, i) {
          return '<article class="admin-row admin-row--col"><div><strong>' + esc(gx.libelle) + '</strong><span class="muted">' + gx.eleves.length + " élève(s) : " + esc(gx.eleves.map(nom).join(", ")) + "</span></div>" +
            '<div class="pack__actions"><select data-rattacher-poste="' + i + '" aria-label="Poste de la base"><option value="">Rattacher à un poste…</option>' + optionsPostes + "</select>" +
            '<button type="button" class="btn btn--sm" data-rattacher="' + i + '">Rattacher</button></div></article>';
        }).join("") : '<p class="sub">Rien à trier : tous les métiers visés sont dans la base.</p>') + "</section>" +

        '<section class="glass card" id="signalements"><div class="section-head"><h2>Signalements et difficultés</h2><span class="muted">' + signaux.length + "</span></div>" +
        '<p class="help">Erreurs signalées par les élèves pendant les tests, et difficultés expliquées sur une période de leur parcours (le site leur promet une réponse par mail).</p>' +
        (signaux.length ? signaux.map(function (x) {
          var el = profils.filter(function (p) { return p.id === x.user_id; })[0];
          return '<article class="admin-row admin-row--col"><div><strong>' + esc((x.type === "retour" ? "Difficulté · " : "Erreur · ") + (x.element || x.page || "")) + '</strong><span class="muted">' + esc([el ? nom(el) : "", el ? el.email : "", dateFr(x.created_at)].filter(Boolean).join(" · ")) + "</span>" +
            '<span class="muted">« ' + esc(x.message) + " »</span></div>" +
            '<select data-statut-signal="' + x.id + '" aria-label="Statut">' + ["nouveau", "traité"].map(function (sx) { return "<option" + (x.statut === sx ? " selected" : "") + ">" + sx + "</option>"; }).join("") + "</select></article>";
        }).join("") : '<p class="sub">Aucun signalement pour le moment.</p>') + "</section>" +

        (function () {
          /* Liens vers d'autres sites : livres, formations, événements (table clics_liens, sans identifiant) */
          var parLien = {}, parType = { livre: 0, formation: 0, evenement: 0, site: 0 };
          sortants.forEach(function (x) { var k = x.type + "|" + (x.libelle || x.url); parLien[k] = (parLien[k] || 0) + 1; parType[x.type] = (parType[x.type] || 0) + 1; });
          var top = Object.keys(parLien).sort(function (a, b) { return parLien[b] - parLien[a]; }).slice(0, 30);
          var nomType = { livre: "Livre", formation: "Formation", evenement: "Événement", site: "Autre site" };
          return '<section class="glass card" id="liens-cliques"><h2>Liens les plus cliqués</h2><p class="sub">Clics des étudiants vers d\'autres sites (Amazon, formations, événements), comptés même sans accord pour Clarity, sans savoir qui a cliqué.</p>' +
            dl([["Livres", String(parType.livre) + " clic(s)"], ["Formations", String(parType.formation) + " clic(s)"], ["Événements", String(parType.evenement) + " clic(s)"], ["Autres sites", String(parType.site) + " clic(s)"]]) +
            (top.length ? dl(top.map(function (k) { var t = k.split("|"); return [nomType[t[0]] + " · " + t.slice(1).join("|"), String(parLien[k]) + " clic(s)"]; })) : '<p class="sub">Aucun clic pour le moment.</p>') + "</section>";
        })() +
        '<section class="glass card"><h2>Intérêt pour les rubriques à venir</h2><p class="sub">Clics des étudiants sur les rubriques grisées.</p>' +
        dl([["Marché", String(nbClics.marche || 0) + " clic(s)"], ["Investir", String(nbClics.investir || 0) + " clic(s)"], ["Mon appartement", String(nbClics.appartement || 0) + " clic(s)"]]) + "</section>";
    }

    root.addEventListener("click", async function (e) {
      var co = e.target.closest("[data-campus-ok]"), cn = e.target.closest("[data-campus-non]");
      if (co || cn) {
        var cid = (co || cn).getAttribute(co ? "data-campus-ok" : "data-campus-non"), maj = { statut: co ? "validé" : "refusé" };
        if (co) {
          var x = (await c.from("campus").select("lieu, nom, lat, lon").eq("id", cid).single()).data || {};
          if (x.lat != null) { maj.lat = x.lat; maj.lon = x.lon; }
          else try {
            var g = await (await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=fr&accept-language=fr&q=" + encodeURIComponent(x.lieu || x.nom))).json();
            if (g && g[0]) { maj.lat = Number(g[0].lat); maj.lon = Number(g[0].lon); }
          } catch (err) { /* sans coordonnées : distances indisponibles pour ce campus */ }
        }
        var uc = await c.from("campus").update(maj).eq("id", cid);
        if (co && !uc.error && maj.lat != null) {
          try {
            var au = await autourOSM(maj.lat, maj.lon);
            if (au.length) await c.from("campus").update({ autour: au }).eq("id", cid).is("autour", null);
          } catch (err) { /* l'encart « Autour du campus » reste vide pour ce campus */ }
        }
        toast(uc.error ? "Ça n'a pas marché : " + uc.error.message : (co ? (maj.lat ? "Campus validé et placé sur la carte." : "Campus validé, mais l'adresse n'a pas été trouvée sur la carte.") : "Campus refusé."));
        charger();
        return;
      }
      if (e.target.closest("[data-autour-completer]")) {
        var bt = e.target.closest("[data-autour-completer]"), etat = root.querySelector("[data-autour-etat]"), faits = 0, rates = 0;
        var aFaire = campusAdmin.filter(function (x) { return x.statut === "validé" && x.lat != null && !(x.autour && x.autour.length); });
        bt.disabled = true;
        for (var k = 0; k < aFaire.length; k++) {
          var x = aFaire[k];
          if (etat) etat.textContent = "Calcul en cours : " + (k + 1) + " / " + aFaire.length + " (" + x.nom + ")…";
          try {
            /* Résultats déjà calculés dans ce navigateur (cache), sinon OpenStreetMap */
            var au = store.get("autour." + x.id, null) || await autourOSM(x.lat, x.lon);
            if (au && au.length) {
              store.set("autour." + x.id, au);
              var ua = await c.from("campus").update({ autour: au }).eq("id", x.id).is("autour", null);
              if (ua.error) rates++; else faits++;
            } else rates++;
          } catch (err) { rates++; }
        }
        toast(faits + " encart(s) « Autour du campus » ajouté(s)" + (rates ? ", " + rates + " à refaire plus tard (OpenStreetMap n'a pas répondu)" : "") + ".");
        charger();
        return;
      }
      var rat = e.target.closest("[data-rattacher]");
      if (rat) {
        var i = rat.getAttribute("data-rattacher"), sel = root.querySelector('[data-rattacher-poste="' + i + '"]'), cible = POSTES[sel && sel.value];
        if (!cible) { toast("Choisis d'abord le poste de la base."); return; }
        var gx = triCourant[i];
        if (!gx) return;
        rat.disabled = true;
        var erreurs = 0;
        for (var k = 0; k < gx.eleves.length; k++) {
          var el = gx.eleves[k];
          var ur = await c.from("profils").update({ metier_vise: cible.libelle, metier_autre: el.metier_autre || el.metier_vise }).eq("id", el.id);
          if (ur.error) erreurs++;
        }
        toast(erreurs ? "Ça n'a pas marché pour " + erreurs + " élève(s)." : "« " + gx.libelle + " » rattaché à " + cible.libelle + " pour " + gx.eleves.length + " élève(s).");
        charger();
        return;
      }
      var v = e.target.closest("[data-valider]"), r = e.target.closest("[data-refuser]");
      if (!v && !r) return;
      var id = (v || r).getAttribute(v ? "data-valider" : "data-refuser");
      var u = await c.from("profils").update({ statut_compte: v ? "validé" : "refusé" }).eq("id", id).select("id, prenom, nom, email").single();
      if (u.error) { toast("Ça n'a pas marché : " + u.error.message); return; }
      toast(v ? "Compte validé. " + (u.data.prenom || "L'élève") + " reçoit le mail de bienvenue automatiquement." : "Compte refusé.");
      charger();
    });
    root.addEventListener("change", async function (e) {
      var s = e.target.closest("[data-statut-cand]"), o = e.target.closest("[data-statut-offre]"), sg = e.target.closest("[data-statut-signal]");
      if (sg) {
        var us = await c.from("signalements").update({ statut: sg.value }).eq("id", sg.getAttribute("data-statut-signal"));
        toast(us.error ? "Ça n'a pas marché : " + us.error.message : "Statut mis à jour.");
        return;
      }
      if (s) {
        var u = await c.from("candidatures").update({ statut: s.value }).eq("id", s.getAttribute("data-statut-cand"));
        toast(u.error ? "Ça n'a pas marché : " + u.error.message : "Statut mis à jour.");
      }
      if (o) {
        var u2 = await c.from("logements_proposes").update({ statut: o.value }).eq("id", o.getAttribute("data-statut-offre"));
        toast(u2.error ? "Ça n'a pas marché : " + u2.error.message : "Statut mis à jour.");
      }
    });
    root.addEventListener("click", function (e) {
      var fb = e.target.closest("[data-filtre-suivi]");
      if (fb) { filtreSuivi = fb.getAttribute("data-filtre-suivi"); charger().then(function () { var el = $("#eleves"); if (el) el.scrollIntoView(); }); }
    });
    root.addEventListener("change", function (e) {
      var t = e.target.closest("[data-tri-eleves]");
      if (t) { triEleves = t.value; charger().then(function () { var el = $("#eleves"); if (el) el.scrollIntoView(); }); }
    });
    root.addEventListener("submit", async function (e) {
      var sf = e.target.closest("[data-suivi]");
      if (sf) {
        e.preventDefault();
        var maj = { suivi_statut: sf.suivi_statut.value || null, relance_le: sf.relance_le.value || null, suivi_raison: sf.suivi_raison.value.trim() || null,
          suivi_par_hive: sf.suivi_par_hive.checked, est_test: sf.est_test.checked };
        var us = await c.from("profils").update(maj).eq("id", sf.getAttribute("data-suivi"));
        toast(us.error ? "Ça n'a pas marché : " + us.error.message : "Suivi enregistré.");
        if (!us.error) charger();
        return;
      }
      if (e.target.id !== "form-prop") return;
      e.preventDefault();
      var f = e.target;
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var u = await c.from("propositions").insert({ user_id: f.user_id.value, logement_id: f.logement_id.value, note: f.note.value.trim() || null });
      if (u.error) { toast(u.error.code === "23505" ? "Ce logement a déjà été proposé à cet élève." : "Ça n'a pas marché : " + u.error.message); return; }
      toast("Proposition envoyée : l'élève la voit sur la page Logements.");
      charger();
    });
    charger();
  }

  /* ---------- Marché : annonces avec tags, dont la revente de billets ---------- */
  function pageMarche() {
    var p = D.pack;
    $("#pack-items").innerHTML = p.objets.map(function (o) {
      return '<div class="pack__item">' + svg(o[0], 24) + "<span>" + esc(o[1]) + "</span></div>";
    }).join("");

    var CATS = ["Tout", "Billets", "Meubles", "Vélos", "Manuels", "Électroménager", "Tenue d'entretien"];
    var ICONE = { Billets: "ticket", Meubles: "chair", "Vélos": "bike", Manuels: "book", "Électroménager": "micro", "Tenue d'entretien": "users" };
    var MAX_BILLETS = 2;
    var mine = store.get("annonces", []);
    var state = { cat: "Tout", tags: [], q: "", allTags: false };
    var today = new Date(); today.setHours(0, 0, 0, 0);

    function isTicket(o) { return o.categorie === "Billets"; }
    function upcoming(o) { return !isTicket(o) || new Date(o.date + "T23:59:00") >= today; }
    function all() { return mine.concat(D.objets.map(function (o) { return Object.assign({}, o, { lieu: perso(o.lieu) }); })).filter(upcoming); }
    function dateCourte(iso) {
      return new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
    }
    function prix(o) { return o.prix === 0 ? "Gratuit" : euros(o.prix); }
    function star() {
      return '<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" style="fill:#322C26" stroke="#322C26" stroke-width="1.6" stroke-linejoin="round">' + STAR + "</svg>";
    }

    $("#categories").innerHTML = CATS.map(function (c, i) {
      return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + "</button>";
    }).join("");

    function card(o) {
      var t = isTicket(o);
      var who = o.mine ? "Toi" : o.vendeur;
      return '<article class="item glass">' +
        '<span class="item__visual">' + svg(o.icone, 32) + (t ? '<span class="item__date">' + ico("cal") + esc(dateCourte(o.date)) + "</span>" : "") + "</span>" +
        '<div class="item__row"><span class="item__name">' + esc(o.nom) + '</span><span class="item__price">' + prix(o) + (t ? "<small> /place</small>" : "") + "</span></div>" +
        (t ? '<span class="item__seller">Prix d\'achat : ' + euros(o.prixAchat) + " · " + o.places + (o.places > 1 ? " places" : " place") + "</span>" : "") +
        '<span class="item__seller">' + esc(who) + (o.mine ? "" : ' · <span class="nowrap"><span class="ico" role="img" aria-label="Vendeur noté ' + fr(o.note) + ' sur 5">' + star() + "</span>" + fr(o.note) + "</span>") + "</span>" +
        '<span class="item__seller"><span class="ico">' + svg("pin") + "</span>" + esc(o.lieu) + "</span>" +
        '<div class="tags item__tags">' + o.tags.map(function (tg) {
          var on = state.tags.indexOf(tg) !== -1;
          return '<button type="button" class="tag tag-btn' + (on ? " tag--fill" : "") + '" data-tag="' + esc(tg) + '" aria-pressed="' + on + '">' + esc(tg) + "</button>";
        }).join("") + "</div>" +
        (o.mine ? '<button type="button" class="btn btn--ghost btn--sm" data-retirer="' + o.id + '">Retirer l\'annonce</button>'
                : '<button type="button" class="btn btn--ghost btn--sm" data-toast="Message envoyé à ' + esc(o.vendeur.split(",")[0]) + ' : réponse dans ta messagerie Hive.">Contacter</button>') +
        "</article>";
    }

    function render() {
      var base = all().filter(function (o) {
        if (state.cat !== "Tout" && o.categorie !== state.cat) return false;
        if (state.q && norm(o.nom + " " + o.categorie + " " + o.tags.join(" ")).indexOf(norm(state.q)) === -1) return false;
        return true;
      });

      var counts = {};
      base.forEach(function (o) { o.tags.forEach(function (tg) { counts[tg] = (counts[tg] || 0) + 1; }); });
      state.tags.forEach(function (tg) { if (!counts[tg]) counts[tg] = 0; });
      var names = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b, "fr"); });
      var LIMITE = 10, cache = 0;
      if (!state.allTags && names.length > LIMITE) {
        var shown = names.slice(0, LIMITE);
        state.tags.forEach(function (tg) { if (shown.indexOf(tg) === -1) shown.push(tg); });
        cache = names.length - shown.length;
        names = shown;
      }
      $("#tags").innerHTML = names.map(function (tg) {
        return '<button type="button" class="pill-btn" data-tag="' + esc(tg) + '" aria-pressed="' + (state.tags.indexOf(tg) !== -1) + '">' + esc(tg) + ' <span class="count">' + counts[tg] + "</span></button>";
      }).join("") + (cache ? '<button type="button" class="pill-btn pill-btn--clear" data-tags-more>+ ' + cache + " tags</button>" : "")
        + (state.allTags && names.length > LIMITE ? '<button type="button" class="pill-btn pill-btn--clear" data-tags-more>Moins de tags</button>' : "")
        + (state.tags.length ? '<button type="button" class="pill-btn pill-btn--clear" data-tags-clear>Effacer les tags</button>' : "");

      var list = base.filter(function (o) { return state.tags.every(function (tg) { return o.tags.indexOf(tg) !== -1; }); });
      $("#nb-annonces").textContent = list.length + (list.length > 1 ? " annonces" : " annonce");
      $("#note-billets").hidden = !(state.cat === "Billets" || list.some(isTicket) && state.cat === "Tout" && state.tags.length);
      $("#objets").innerHTML = list.length ? list.map(card).join("") :
        '<p class="empty glass" style="grid-column:1/-1">Aucune annonce avec ces filtres. <button type="button" class="btn btn--ghost" data-tags-clear>Effacer les tags</button></p>';
    }

    function toggleTag(tg) {
      var i = state.tags.indexOf(tg);
      if (i === -1) state.tags.push(tg); else state.tags.splice(i, 1);
      render();
    }

    $("#categories").addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]");
      if (!b) return;
      state.cat = b.getAttribute("data-cat");
      state.tags = [];
      $$("#categories [data-cat]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      render();
    });
    $("#tags").addEventListener("click", function (e) {
      if (e.target.closest("[data-tags-more]")) { state.allTags = !state.allTags; render(); return; }
      var b = e.target.closest("[data-tag]");
      if (b) toggleTag(b.getAttribute("data-tag"));
    });
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-tags-clear]")) { state.tags = []; render(); }
    });
    $("#objets").addEventListener("click", function (e) {
      var b = e.target.closest("[data-tag]");
      if (b) { toggleTag(b.getAttribute("data-tag")); return; }
      var r = e.target.closest("[data-retirer]");
      if (r) {
        mine = mine.filter(function (o) { return o.id !== r.getAttribute("data-retirer"); });
        store.set("annonces", mine);
        render();
        toast("Annonce retirée.");
      }
    });
    $("#recherche").addEventListener("input", function (e) { state.q = e.target.value.trim(); render(); });

    /* Mise en vente */
    var panel = $("#vendre"), form = $("#form-vente"), err = $("#erreur-vente");
    var chosen = [];
    $("#cat-vente").innerHTML = CATS.slice(1).map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("");

    function suggestions() {
      var t = form.categorie.value === "Billets";
      var list = (t ? D.tagsProposes.Billets : D.tagsProposes.autres).concat(chosen).filter(function (x, i, a) { return a.indexOf(x) === i; });
      $("#tags-vente").innerHTML = list.map(function (tg) {
        return '<button type="button" class="pill-btn" data-choix="' + esc(tg) + '" aria-pressed="' + (chosen.indexOf(tg) !== -1) + '">' + esc(tg) + "</button>";
      }).join("");
    }
    function syncForm() {
      var t = form.categorie.value === "Billets";
      $("#champs-billet").hidden = !t;
      ["date", "prixAchat", "engagement"].forEach(function (n) { form[n].required = t; });
      form.nom.placeholder = t ? "Place concert · Le Dôme" : "Bureau et chaise";
      $("#label-prix").firstChild.nodeValue = t ? "Prix par place (€)" : "Prix (€, 0 pour un don)";
      chosen = chosen.filter(function (x) { return (t ? D.tagsProposes.Billets : D.tagsProposes.autres).indexOf(x) !== -1 || [].concat(D.tagsProposes.Billets, D.tagsProposes.autres).indexOf(x) === -1; });
      suggestions();
    }
    function openPanel(cat) {
      panel.hidden = false;
      if (cat) form.categorie.value = cat;
      syncForm();
      $("[data-sell-open]").setAttribute("aria-expanded", "true");
      form.nom.focus();
    }
    function closePanel() {
      panel.hidden = true;
      $("[data-sell-open]").setAttribute("aria-expanded", "false");
      form.reset(); chosen = []; err.textContent = "";
    }

    document.addEventListener("click", function (e) {
      var o = e.target.closest("[data-sell-open]");
      if (o) { if (panel.hidden) openPanel(o.getAttribute("data-sell-open") || (state.cat !== "Tout" ? state.cat : "")); else closePanel(); }
      if (e.target.closest("[data-sell-close]")) closePanel();
    });
    form.categorie.addEventListener("change", syncForm);
    $("#tags-vente").addEventListener("click", function (e) {
      var b = e.target.closest("[data-choix]");
      if (!b) return;
      var tg = b.getAttribute("data-choix"), i = chosen.indexOf(tg);
      if (i === -1) chosen.push(tg); else chosen.splice(i, 1);
      suggestions();
    });
    function addFreeTag() {
      var v = form.tagLibre.value.trim().replace(/\s+/g, " ");
      if (!v) return;
      v = v.charAt(0).toUpperCase() + v.slice(1, 30);
      if (chosen.indexOf(v) === -1) chosen.push(v);
      form.tagLibre.value = "";
      suggestions();
    }
    $("[data-tag-add]").addEventListener("click", addFreeTag);
    form.tagLibre.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); addFreeTag(); } });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      err.textContent = "";
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var t = form.categorie.value === "Billets";
      var montant = Math.round(Number(form.prix.value));
      var tags = chosen.slice();
      var annonce = {
        id: "u" + Date.now(), mine: true, nom: form.nom.value.trim(), prix: montant, categorie: form.categorie.value,
        icone: ICONE[form.categorie.value] || "box", vendeur: "Toi", note: 0, lieu: t ? "Billet électronique" : "Remise en main propre", tags: tags
      };
      if (t) {
        var achat = Math.round(Number(form.prixAchat.value));
        if (montant > achat) { err.textContent = "Le prix par place ne peut pas dépasser le prix d'achat (" + euros(achat) + ")."; form.prix.focus(); return; }
        if (new Date(form.date.value + "T23:59:00") < today) { err.textContent = "L'événement est déjà passé."; form.date.focus(); return; }
        if (mine.filter(isTicket).length >= MAX_BILLETS) { err.textContent = "Tu as déjà " + MAX_BILLETS + " annonces de billets : la revente reste occasionnelle sur Hive."; return; }
        annonce.date = form.date.value;
        annonce.prixAchat = achat;
        annonce.places = Number(form.places.value);
        tags.push(montant === achat ? "Prix coûtant" : "Sous le prix d'achat");
        if (form.nominatif.checked) tags.push("Billet nominatif", "Transfert officiel");
      } else if (montant === 0) {
        tags.push("Don");
      }
      annonce.tags = tags.filter(function (x, i, a) { return a.indexOf(x) === i; });
      if (!annonce.tags.length) annonce.tags = ["Nouveau"];
      mine.unshift(annonce);
      store.set("annonces", mine);
      var cat = annonce.categorie;
      closePanel();
      state.cat = cat; state.tags = []; state.q = ""; $("#recherche").value = "";
      $$("#categories [data-cat]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-cat") === cat)); });
      render();
      toast("Annonce publiée auprès des étudiants.");
    });

    if (new URLSearchParams(window.location.search).get("cat") === "Billets") {
      state.cat = "Billets";
      $$("#categories [data-cat]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-cat") === "Billets")); });
    }
    render();
  }

  /* ---------- Parcours : de l'entrée en école au premier emploi ---------- */
  /* Poste suivi dans Mon parcours : le choix fait sur la page, sinon le métier visé du profil, sinon la démo M&A */
  function posteCourant(pr) {
    if (pr && metierRenseigne(pr.metier_vise) && store.get("parcours.depuis", null) !== pr.metier_vise) {
      var pv = posteDe(pr.metier_vise);
      store.set("parcours.depuis", pr.metier_vise);
      store.set("parcours.poste", pv ? pv.id : null);
    }
    var id = store.get("parcours.poste", null);
    if (id && POSTES[id]) return id;
    var ancien = store.get("parcours.metier", null);
    return ancien === "trading" ? "trading" : "ma-mid";
  }
  function metierCourant() { var po = POSTES[posteCourant(null)]; return po ? po.id : "ma-mid"; }

  /* ---------- Parcours : historique, recommandations et avis Hive ---------- */
  var PERIODES = {
    L3: { label: "Stage de L3", court: "Stage de L3" },
    M1: { label: "Année de M1", court: "M1" },
    C1: { label: "Césure P1", court: "Césure P1" },
    C2: { label: "Césure P2", court: "Césure P2" },
    M2: { label: "Stage de fin d'études", court: "Fin d'études" },
    CDI: { label: "Premier emploi", court: "Premier emploi" },
    avant: { label: "Avant la L3", court: "Avant la L3" },
    APRES: { label: "Après le M2", court: "Après le M2" }
  };
  var PERIODES_STAGE = ["L3", "C1", "C2", "M2"];
  var PERIODE_OPTION = { L3: "l3", C1: "p1", C2: "p2", M2: "fe", CDI: "emploi" };
  var ANNEES_PARCOURS = [
    { id: "AVANT", label: "Avant la L3", periodes: ["avant"] },
    { id: "L3", label: "L3", periodes: ["L3"] },
    { id: "M1", label: "M1", periodes: ["M1"] },
    { id: "CES", label: "Année de césure", periodes: ["C1", "C2"] },
    { id: "M2", label: "M2", periodes: ["M2"] },
    { id: "APRES", label: "Après le M2", periodes: ["APRES"] },
    { id: "EMPLOI", label: "Premier emploi", periodes: ["CDI"] }
  ];
  var ANNEE_ACTUELLE = [["L3", "En L3"], ["M1", "En M1"], ["C1", "En césure, 1re période"], ["C2", "En césure, 2e période"], ["M2", "En M2"], ["diplome", "Diplômé·e, je cherche mon premier poste"]];
  var CATEGORIES = {
    stage: { nom: "Stages et contrats", un: "un stage ou un contrat", icone: "building", types: ["Stage", "Alternance", "CDD", "Job étudiant", "Autre contrat"],
      titre: "Poste ou mission *", structure: "Entreprise ou structure", detail: "Ce que tu y as appris" },
    formation: { nom: "Formations", un: "une formation", icone: "book", types: ["Formation payante", "Formation gratuite ou MOOC", "Livre", "Cours à l'école"],
      titre: "Intitulé *", structure: "Organisme ou auteur", detail: "Ce que tu en retiens" },
    networking: { nom: "Networking", un: "un moment de networking", icone: "users", types: ["Événement", "Échange avec un professionnel", "Échange avec un recruteur (RH)", "Rendez-vous ou appel", "Message à un ancien"],
      titre: "Événement ou personne rencontrée *", structure: "Entreprise ou organisateur", detail: "Qui relancer, et quand" },
    certificat: { nom: "Certificats", un: "un certificat", icone: "check", types: ["Anglais (TOEIC, TOEFL, IELTS…)", "Français (Voltaire…)", "Finance (AMF, CFA…)", "Autre"],
      titre: "Certificat *", structure: "Organisme", detail: "Score ou niveau" }
  };
  var PIL = D.piliers || null; /* piliers.js : chargé par parcours.html et explorer.html (fiches Événements) */
  var NET_PRO = "Échange avec un professionnel", NET_RH = "Échange avec un recruteur (RH)";
  var SAVOIRS_COMMUNS = ["Anglais professionnel", "Français écrit (orthographe)", "CV d'une page et pitch de 2 minutes"];
  var STATUTS_SAVOIR = [["a_travailler", "À travailler"], ["en_cours", "En cours"], ["maitrise", "Maîtrisé"]];
  var ECHELLE_MA = { "audit-b4": "audit", "audit-t2": "audit", "ts-b4": "ts", "ts-t2": "ts", "ma-small": "small", "ma-regional": "small", "ma-mid": "mid", "ma-secteur": "mid", "ma-large": "large" };

  function ordreActuel(a) { return a === "diplome" ? 5 : (ORDRE_ETAPES[a] === undefined ? 1 : ORDRE_ETAPES[a]); }
  function anneeIdx(a) { var x = { L3: 0, M1: 1, C1: 2, C2: 2, M2: 3, diplome: 4 }[a]; return x === undefined ? 1 : x; }
  var ANNEE_COURT = { L3: "L3", M1: "M1", C1: "césure, 1re période", C2: "césure, 2e période", M2: "M2", diplome: "jeune diplômé·e" };
  var STAGE_DE = { L3: "de L3", C1: "de césure P1", C2: "de césure P2", M2: "de fin d'études" };
  function libAnnee(a) { var x = ANNEE_ACTUELLE.filter(function (y) { return y[0] === a; })[0]; return x ? x[1] : a; }
  /* Calendrier recalculé à partir de l'année actuelle (l'année scolaire commence en septembre) */
  function calendrier(annee) {
    var now = new Date(), y0 = now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1;
    function debut(i) { return y0 + (i - anneeIdx(annee)); }
    var s = debut(2), m2 = debut(3);
    return {
      annees: { AVANT: "avant " + debut(0), APRES: "après " + (m2 + 1), L3: debut(0) + " – " + (debut(0) + 1), M1: debut(1) + " – " + (debut(1) + 1), CES: s + " – " + (s + 1), M2: m2 + " – " + (m2 + 1), EMPLOI: "Sept. " + (m2 + 1) },
      periodes: { L3: "juin – août " + (debut(0) + 1), M1: "sept. " + debut(1) + " – juin " + (debut(1) + 1), C1: "juil. – déc. " + s, C2: "janv. – juin " + (s + 1), M2: "janv. – juin " + (m2 + 1), CDI: "à partir de septembre " + (m2 + 1) },
      debuts: { L3: new Date(debut(0) + 1, 5, 1), C1: new Date(s, 6, 1), C2: new Date(s + 1, 0, 1), M2: new Date(m2 + 1, 0, 1), CDI: new Date(m2 + 1, 8, 1) }
    };
  }
  function moisEntre(a, b) { return (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()); }
  function moisAnnee(d) { return ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."][d.getMonth()] + " " + d.getFullYear(); }
  function voiesDe(po) {
    return (po.voies || []).concat(po.famille.voies || []).filter(function (v, i, arr) { return v && v !== po.libelle && arr.indexOf(v) === i; });
  }

  /* Avis Hive sur un objectif : une règle chiffrée, un avis et jamais une vérité.
     Base = facilité d'accès au poste depuis le groupe de l'école ; puis le temps restant, les expériences,
     le réseau (qui compte d'autant plus que l'objectif est sélectif), les savoir-faire, les certificats et formations. */
  /* Valeur de départ de l'avis selon le moment d'accès. M2 passé de 0,14 à 0,35 le 01/12 (classeur Hive_avis_parametres.xlsx). */
  var BASE_AVIS = { L3: 0.80, M1: 0.74, C1: 0.68, C2: 0.47, M2: 0.35, CDI: 0.12, "1-3": 0.10, "—": 0.06 };
  /* Métier le plus proche d'une expérience, d'après son intitulé et l'entreprise (19/12) : sert à l'import LinkedIn et à l'avis Hive */
  var MOTS_POSTES = [
    [/search fund/, "pe-search"], [/venture capital|\bvc\b/, "vc"], [/private equity|capital[- ]investissement|\blbo\b|\bbuy[- ]out/, "pe-mid"],
    [/\bm ?& ?a\b|mergers|fusions?[- ]acquisitions?|corporate finance|lead advisory|investment bank|banque d.affaires/, "ma-mid"],
    [/transaction services|due diligence/, "ts-b4"], [/valuation|evaluation financiere/, "valuation"], [/restructur/, "restructuring"], [/audit interne|internal audit/, "audit-interne"],
    [/\baudit/, "audit-b4"], [/expert(ise)?[- ]compta|comptab/, "expertise"],
    [/equity research|analyste actions/, "er"], [/asset manag|gestion d.actifs|portfolio|gerant/, "asset"], [/structur(eur|ing|ation)/, "structuration"],
    [/trad(er|ing)|sales & trading|salle des marches/, "trading"], [/leveraged|levfin|acquisition finance/, "levfin"], [/corporate banking|charge d.affaires entreprises/, "corpbank"],
    [/project finance|financement de projets?/, "projfin"], [/\bcredit\b|analyste credit/, "credit"], [/fp ?& ?a|controle de gestion|controleur de gestion|controller/, "fpa"],
    [/tresor|treasury|cash manag/, "tresorerie"], [/\brisk|risque|middle office|back office|compliance|conformite/, "risk"],
    [/mckinsey|boston consulting|\bbcg\b|\bbain\b/, "mbb"], [/strateg/, "strat-tier2"], [/transformation/, "transformation"], [/consult/, "management"],
    [/co-?found|cofondat|fondat|founder|createur d.entreprise|entrepreneur/, "fondateur"], [/chief of staff/, "cos"],
    [/product marketing/, "pmm"], [/brand|chef de produit|marketing produit/, "brand"], [/growth/, "growth"], [/\bcrm\b/, "crm"], [/social media|community manag/, "social"], [/marketing/, "mkt-digital"],
    [/business develop|bizdev|developpement commercial/, "bizdev"], [/key account|grands comptes/, "kam"], [/account (executive|manager)|commercial|sales|vente/, "account-manager"],
    [/product (manager|owner)/, "pm"], [/data|bi analyst|business intelligence/, "da"], [/business analyst/, "ba"],
    [/achat|procurement|buyer|acheteur/, "acheteur"], [/supply|logisti/, "sca"], [/export|international/, "ibd"],
    [/recrut|talent|ressources humaines|human resources|\bhr\b|\brh\b/, "ta"], [/luxe|luxury/, "retail-luxe"], [/communication/, "comm"], [/evenement|event/, "event"],
    [/\brse\b|\besg\b|\bcsr\b|sustainab|durable/, "consult-esg"],
    [/banque|bank|finance|financ/, "corpbank"]
  ];
  /* Familles proches : une expérience dans l'une compte pour l'autre (+5) */
  var FAMILLES_PROCHES = { ma: ["pe", "finance", "audit"], pe: ["ma", "finance", "audit"], finance: ["ma", "pe", "audit"], audit: ["ma", "pe", "finance", "conseil"],
    conseil: ["audit", "entrepreneuriat", "data", "rse"], entrepreneuriat: ["conseil", "commerce", "marketing"], marketing: ["commerce", "communication", "luxe"],
    commerce: ["marketing", "international"], communication: ["marketing", "luxe"], luxe: ["marketing", "communication"], data: ["conseil", "supply"],
    supply: ["data", "international"], international: ["commerce", "supply"], rh: ["conseil"], rse: ["conseil", "finance"] };
  function devinerPoste(titre, entreprise) {
    var t = norm(String(titre || "")), e = norm(String(entreprise || ""));
    for (var i = 0; i < MOTS_POSTES.length; i++) if (MOTS_POSTES[i][0].test(t)) return POSTES[MOTS_POSTES[i][1]] ? MOTS_POSTES[i][1] : null;
    for (var k = 0; k < MOTS_POSTES.length - 1; k++) if (MOTS_POSTES[k][0].test(e)) return POSTES[MOTS_POSTES[k][1]] ? MOTS_POSTES[k][1] : null;
    return null;
  }
  /* Meilleur diplôme : un 2e programme dans une école mieux classée change le point de départ */
  function groupeOuRien(nom) {
    var n = motsEcole(nom);
    if (!n) return null;
    for (var i = 0; i < CARR.groupes.length; i++) {
      var g = CARR.groupes[i][0];
      if ((CARR.ecoles[g] || []).some(function (k) { var m = motsEcole(k); return m && n.indexOf(m) !== -1; })) return g;
    }
    return null;
  }
  function meilleurDiplome(groupe, elements) {
    var rang = function (g) { for (var i = 0; i < CARR.groupes.length; i++) if (CARR.groupes[i][0] === g) return i; return 99; };
    var best = { groupe: groupe, ecole: null };
    (elements || []).filter(function (e) { return e.categorie === "formation" && /dipl[oô]me|programme/i.test(e.sous_type || ""); }).forEach(function (e) {
      var g = groupeOuRien(e.structure) || groupeOuRien(e.titre);
      if (g && rang(g) < rang(best.groupe)) best = { groupe: g, ecole: e.structure || e.titre };
    });
    return best;
  }
  function moisExperience(e) {
    var m = String(e.detail || "").match(/(\d+)\s*(mos?|mois|months?)\b/i), y = String(e.detail || "").match(/(\d+)\s*(yrs?|ans?|years?)\b/i);
    return (y ? Number(y[1]) * 12 : 0) + (m ? Number(m[1]) : 0) || null;
  }
  /* Avis Hive sur un objectif (barème du 19/12, validé par Loïc) : un point de départ (difficulté du métier depuis le meilleur diplôme),
     puis uniquement des plus, plafonnés par ligne. Le temps restant ne retire plus de points. */
  function avisObjectif(po, groupe, annee, elements, savoirs) {
    elements = elements || []; savoirs = savoirs || [];
    var md = meilleurDiplome(groupe, elements), g = md.groupe;
    var code = po ? momentPour(po, g) : "C2";
    var A = ORDRE_ETAPES[code] === undefined ? 7 : ORDRE_ETAPES[code];
    var base = BASE_AVIS[code] === undefined ? 0.06 : BASE_AVIS[code], durete = 1 - base;
    var cur = ordreActuel(annee);
    var R = PERIODES_STAGE.filter(function (k) { return ORDRE_ETAPES[k] >= cur; }).length;
    var temps = R >= 3 ? 0.04 : 0;
    var V = po ? voiesDe(po) : [], exp = 0, entre = 0, lignes = [];
    elements.filter(function (e) { return e.categorie === "stage"; }).forEach(function (e) {
      var pid = e.poste_id || devinerPoste(e.titre, e.structure), pe = POSTES[pid], pts, pourquoi;
      if (pid === "fondateur" && !(po && po.famille.id === "entrepreneuriat")) { var f = Math.min(0.05 - entre, 0.05); if (f > 0) { entre += f; lignes.push([e.titre + (e.structure ? " · " + e.structure : ""), f, "création d'entreprise"]); } return; }
      if (po && pid === po.id) { pts = 0.15; pourquoi = "dans le métier visé"; }
      else if (pe && V.indexOf(pe.libelle) !== -1) { pts = 0.10; pourquoi = "voie d'accès du métier"; }
      else if (pe && po && pe.famille.id === po.famille.id) { pts = 0.08; pourquoi = "même famille de métiers"; }
      else if (pe && po && (FAMILLES_PROCHES[po.famille.id] || []).indexOf(pe.famille.id) !== -1) { pts = 0.05; pourquoi = "famille proche (" + pe.famille.nom.split(" :")[0] + ")"; }
      else { pts = 0.03; pourquoi = "autre expérience"; }
      var mois = moisExperience(e);
      if (mois && mois < 3) { pts = pts / 2; pourquoi += ", courte"; }
      if (e.periode === "APRES" && pts >= 0.08) { pts += 0.02; pourquoi += ", après le M2"; }
      var reste = Math.max(0, 0.30 - exp), gagne = Math.min(pts, reste);
      exp += gagne;
      lignes.push([e.titre + (e.structure ? " · " + e.structure : ""), gagne, pourquoi + (gagne < pts ? " (plafond atteint)" : "")]);
    });
    var personnes = elements.filter(function (e) { return e.categorie === "networking"; }).reduce(function (n, e) { return n + (Number(e.personnes) || 1); }, 0);
    var reseau = Math.min(0.20, 0.012 * personnes * (1 + durete));
    var sav = savoirs.length ? 0.08 * savoirs.reduce(function (n, x) { return n + (x.statut === "maitrise" ? 1 : (x.statut === "en_cours" ? 0.5 : 0)); }, 0) / savoirs.length : 0;
    var form = 0, formMet = 0, livres = 0, cert = 0;
    elements.forEach(function (e) {
      var nom = e.titre + (e.structure ? " · " + e.structure : "");
      if (e.categorie === "formation") {
        if (/dipl[oô]me|programme|cours/i.test(e.sous_type || "")) { var a1 = Math.min(0.03, 0.06 - form); if (a1 > 0) { form += a1; lignes.push([nom, a1, "formation diplômante"]); } }
        else if (/livre/i.test(e.sous_type || "")) { var a2 = Math.min(0.01, 0.03 - livres); if (a2 > 0) { livres += a2; lignes.push([nom, a2, "livre"]); } }
        else { var a3 = Math.min(0.03, 0.06 - formMet); if (a3 > 0) { formMet += a3; lignes.push([nom, a3, "formation"]); } }
      }
      if (e.categorie === "certificat") {
        var utile = /anglais|fran[cç]ais|finance/i.test(e.sous_type || ""), a4 = Math.min(utile ? 0.03 : 0.015, 0.08 - cert);
        if (a4 > 0) { cert += a4; lignes.push([nom, a4, utile ? "certification utile" : "certification"]); }
      }
    });
    var autres = form + formMet + livres + cert;
    var total = Math.max(0.05, Math.min(0.95, base + temps + exp + entre + reseau + sav + autres));
    var score = Math.round(total * 100);
    var niv = score >= 70 ? ["Réaliste", "Objectif réaliste : vas-y, en gardant le rythme."]
      : score >= 45 ? ["Atteignable avec du travail", "Objectif atteignable en te donnant les moyens. Sécurise aussi une voie d'accès."]
      : score >= 25 ? ["Ambitieux", "Objectif ambitieux : tente-le, avec un réseau bien ciblé et un plan B solide."]
      : ["Très difficile, pas impossible", "Très difficile, jamais impossible : commence dès maintenant un réseau ciblé et monte marche par marche."];
    function pts(x) { var n = Math.round(x * 100); return n > 0 ? "+" + n : (x > 0 ? "+" + (Math.round(x * 1000) / 10).toString().replace(".", ",") : "+0"); }
    return {
      score: score, niveau: niv[0], avis: niv[1], base: base, code: code, perso: exp + entre + reseau + sav + autres, groupe: g,
      lignes: lignes.map(function (l) { return [l[0], pts(l[1]), l[2]]; }),
      facteurs: [
        ["Point de départ : difficulté depuis une école du " + libGroupe(g) + (md.ecole ? " (meilleur diplôme : " + md.ecole + ")" : "") + ", " + (code === "—" ? "accès très atypique" : "accès " + MOMENT_TXT[code]), String(Math.round(base * 100))],
        ["Commencer tôt : " + R + (R > 1 ? " périodes de stage devant toi" : (R === 1 ? " période de stage devant toi" : " période de stage devant toi, tes expériences prennent le relais")), pts(temps)],
        ["Expériences", pts(exp + entre)],
        ["Réseau : " + personnes + (personnes > 1 ? " personnes rencontrées" : " personne rencontrée") + (durete > 0.5 ? " (compte double sur un objectif sélectif)" : ""), pts(reseau)],
        ["Savoir-faire pour les entretiens", pts(sav)],
        ["Formations et certifications", pts(autres)]
      ]
    };
  }
  function jaugeHtml(av, compact) {
    return '<div class="jauge-avis' + (compact ? " jauge-avis--compact" : "") + '">' +
      '<div class="jauge-avis__haut"><span class="eyebrow">Avis Hive sur cet objectif</span><span class="jauge-avis__niveau"><strong>' + esc(av.niveau) + '</strong><span class="muted">' + av.score + "/100</span></span></div>" +
      '<div class="jauge-avis__barre" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + av.score + '" aria-label="Avis Hive : ' + esc(av.niveau) + '"><div style="width:' + av.score + '%"></div></div>' +
      '<p class="jauge-avis__texte">' + esc(av.avis) + "</p>" +
      (av.base < 0.5 ? '<p class="jauge-avis__reseau">' + ico("users") + "<span>Plus l'objectif est sélectif, plus un réseau bien ciblé compte : un contact rencontré tôt vaut mieux qu'une candidature spontanée en fin d'études.</span></p>" : "") +
      (compact ? '<p class="jauge-avis__note">Un avis calculé, pas une vérité : il monte avec ton travail.</p>'
        : '<details class="jauge-avis__details"><summary>Pourquoi cet avis ?</summary><ul>' + av.facteurs.map(function (f) {
          return "<li><span>" + esc(f[0]) + "</span><b>" + esc(f[1]) + "</b></li>";
        }).join("") + "</ul>" + (av.lignes && av.lignes.length ? '<h4 class="jauge-avis__soustitre">Ce que chaque élément t\'apporte</h4><ul class="jauge-avis__lignes">' + av.lignes.map(function (l) {
          return "<li><span>" + esc(l[0]) + ' <span class="muted">· ' + esc(l[2]) + "</span></span><b>" + esc(l[1]) + "</b></li>";
        }).join("") + "</ul>" : "") + '<p class="help">Tout ce que tu ajoutes ne peut que faire monter ton avis. Un stage dans ton métier rapporte le plus (+15), puis une voie d\'accès (+10), la même famille (+8), le réseau et les certifications.</p><p class="jauge-avis__note">Un avis calculé, pas une vérité. Il monte avec tes expériences, ton réseau et tes savoir-faire.</p></details>') +
      "</div>";
  }

  /* Bandeau de Mon parcours : l'avis Hive en anneau (le détail est dans « Comprendre mon objectif ») */
  function anneauHtml(av) {
    var C = 188.5, d = Math.round(av.score / 100 * C * 10) / 10;
    return '<div class="jauge-avis jauge-avis--anneau"><div class="jauge-avis__haut">' +
      '<svg class="anneau" width="76" height="76" viewBox="0 0 76 76" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + av.score + '" aria-label="Avis Hive : ' + esc(av.niveau) + ", " + av.score + ' sur 100">' +
      '<circle cx="38" cy="38" r="30" class="anneau__fond"></circle><circle cx="38" cy="38" r="30" class="anneau__val" stroke-dasharray="' + d + " " + C + '" transform="rotate(-90 38 38)"></circle>' +
      '<text x="38" y="44" text-anchor="middle" class="anneau__score">' + av.score + "</text></svg>" +
      '<span class="jauge-avis__niveau"><span class="eyebrow">Avis Hive</span><strong>' + esc(av.niveau) + '</strong><span class="muted">' + av.score + "/100</span></span></div>" +
      '<p class="jauge-avis__texte">' + esc(av.avis) + "</p></div>";
  }
  function lignesAvis(av) {
    return (av.lignes && av.lignes.length ? '<h4 class="jauge-avis__soustitre">Ce que chaque élément t\'apporte</h4><ul class="jauge-avis__lignes">' + av.lignes.map(function (l) {
      return "<li><span>" + esc(l[0]) + ' <span class="muted">· ' + esc(l[2]) + "</span></span><b>" + esc(l[1]) + "</b></li>";
    }).join("") + "</ul>" : "") + '<p class="help">Tout ce que tu ajoutes ne peut que faire monter ton avis : un stage dans ton métier rapporte le plus (+15), puis une voie d\'accès (+10), la même famille (+8), le réseau, les formations et les certifications.</p>';
  }
  function pourquoiHtml(av, detail) {
    return '<div class="jauge-avis__details pourquoi">' + (detail ? '<p class="help" id="detail">' + esc(detail) + "</p>" : "") +
      "<ul>" + av.facteurs.map(function (f) { return "<li><span>" + esc(f[0]) + "</span><b>" + esc(f[1]) + "</b></li>"; }).join("") + "</ul>" + lignesAvis(av) +
      (av.base < 0.5 ? '<p class="jauge-avis__reseau">' + ico("users") + "<span>Plus l'objectif est sélectif, plus un réseau bien ciblé compte : un contact rencontré tôt vaut mieux qu'une candidature spontanée en fin d'études.</span></p>" : "") +
      '<p class="jauge-avis__note">Un avis calculé, pas une vérité. Il monte avec tes expériences, ton réseau et tes savoir-faire.</p></div>';
  }

  async function pageParcours(ctx) {
    var P = D.parcours, c = sb();
    var pr = ctx && ctx.m && ctx.m.profil, session = !!(ctx && ctx.m && ctx.m.session && pr);
    var groupe = groupeEcole(ctx && (ctx.campus || ctx.campusVu));
    var inconnu = pr && metierRenseigne(pr.metier_vise) && !posteDe(pr.metier_vise) ? pr.metier_vise : null;
    var st = {
      poste: posteCourant(pr),
      annee: (pr && pr.annee_actuelle) || store.get("parcours.annee", "M1"),
      choix: (session && pr.parcours_choix) || store.get("parcours.choix", {}),
      elements: [], retours: {}, sel: null, toutes: false
    };
    /* Visiteur : aperçu (école, poste, année, avis Hive, première étape), le reste du parcours flouté */
    var apercu = !session;
    /* Compte pas encore validé : le socle commun seulement (TOEIC, Voltaire, réseau de base, savoir-faire communs) ;
       le parcours sur mesure reste flouté le temps que l'équipe le prépare */
    var limite = session && pr.statut_compte !== "validé";
    var ecoleVue = null;
    if (apercu) {
      ecoleVue = store.get("parcours.ecole", null);
      if (ecoleVue && ecoleVue !== "autre" && ecolesConnues().indexOf(ecoleVue) === -1) ecoleVue = null;
      groupe = ecoleVue ? groupeDeEcole(ecoleVue) : (CARR.groupeDefaut || "top20");
    }
    /* Premier passage depuis la mise à jour : les choix gardés dans le navigateur passent dans le profil */
    if (session && c && !pr.parcours_choix && Object.keys(st.choix).length) {
      c.from("profils").update({ parcours_choix: st.choix }).eq("id", pr.id).then(function (r) { if (!r.error) pr.parcours_choix = st.choix; });
    }

    /* Historique : la base pour un élève connecté, le navigateur pour un visiteur (exemple de démonstration) */
    async function chargerHistorique() {
      if (session && c) {
        var r = await c.from("parcours_elements").select("*").eq("user_id", pr.id).order("created_at");
        st.elements = r.error ? [] : (r.data || []);
        var rt = await c.from("signalements").select("element, created_at").eq("type", "retour").eq("user_id", pr.id);
        st.retours = {};
        (rt.data || []).forEach(function (x) { st.retours[x.element] = true; });
      } else {
        st.elements = [];
      }
    }
    async function enregistrerElement(obj, id) {
      if (session && c) {
        var r = id ? await c.from("parcours_elements").update(obj).eq("id", id) : await c.from("parcours_elements").insert(obj);
        if (r.error) { toast("Ça n'a pas marché : " + r.error.message); return false; }
        await chargerHistorique();
        return true;
      }
      var list = st.elements.slice();
      if (id) list = list.map(function (e) { return e.id === id ? Object.assign({}, e, obj) : e; });
      else list.push(Object.assign({ id: "loc-" + Date.now(), created_at: new Date().toISOString() }, obj));
      st.elements = list;
      store.set("parcours.elements", list);
      return true;
    }
    async function retirerElement(id) {
      if (session && c) {
        var r = await c.from("parcours_elements").delete().eq("id", id);
        if (r.error) { toast("Ça n'a pas marché : " + r.error.message); return; }
        await chargerHistorique();
      } else {
        st.elements = st.elements.filter(function (e) { return e.id !== id; });
        store.set("parcours.elements", st.elements);
      }
    }

    function calculer() {
      st.track = trackPour(st.poste, groupe, false);
      /* Avis « Réaliste » grâce au travail de l'élève : l'objectif avance d'une période */
      if (!limite && avanceMeritee(avis())) st.track = trackPour(st.poste, groupe, true);
      /* Choix gardés par poste visé (avant le 02/12 : une seule clé « ma » pour tous les postes M&A) */
      st.metier = st.poste || "ma";
      st.cur = ordreActuel(st.annee);
      st.cal = calendrier(st.annee);
      var aPlanifier = planifiables();
      if (!st.sel || aPlanifier.concat(["CDI"]).indexOf(st.sel) === -1) st.sel = aPlanifier[0] || "CDI";
    }
    function M() { return st.track; }
    function stagesDe(per) { return st.elements.filter(function (e) { return e.categorie === "stage" && e.periode === per; }); }
    function planifiables() {
      return PERIODES_STAGE.filter(function (k) { return ORDRE_ETAPES[k] >= st.cur && !stagesDe(k).length; });
    }
    function optionsDe(liste, per) {
      var o = liste && liste[PERIODE_OPTION[per]];
      if (!o) return [];
      return Array.isArray(o) ? o : (st.elements.some(function (e) { return e.categorie === "stage"; }) ? o.avecExp : o.sansExp);
    }
    /* Choix de l'élève, gardé par intitulé : il ne change jamais quand les options bougent (règle du 02/12).
       Ancien format (position dans la liste) : relu dans les options d'avant la règle. */
    function choixGarde(per) {
      var cle = PERIODE_OPTION[per], fonc = POSTES[st.poste] && POSTES[st.poste].famille.fonctionnel;
      var x = (st.choix[st.metier] || {})[cle];
      if (x === undefined && fonc && st.choix.ma) x = st.choix.ma[cle];
      if (typeof x === "number") { var av = optionsDe(M().optionsAvant || M().options, per); x = av[x] ? av[x][0] : undefined; }
      return typeof x === "string" && x ? x : null;
    }
    function options(per) {
      var o = optionsDe(M().options, per), x = choixGarde(per);
      if (!o.length || !x || o.some(function (y) { return y[0] === x; })) return o;
      /* Option choisie qui n'est plus proposée : gardée telle quelle, en 4e carte */
      var avant = optionsDe(M().optionsAvant, per).filter(function (y) { return y[0] === x; })[0];
      return o.concat([[x, avant ? avant[1] : "L'option que tu avais choisie.", "Ton choix"]]);
    }
    function niveauOpt(o, i) { return (o[i] && o[i][2]) || P.niveaux[i] || ""; }
    /* Objectif dans le plan (règle du 02/12) : période où il devient réaliste, période d'avant où on peut le tenter */
    function cibleObjectif(per) { var t = M(); return per === "CDI" ? t.cibleEmploi : t.cibleStage; }
    function estRealiste(per) { return !!M().realiste && PERIODE_OPTION[per] === M().realiste; }
    function estTenter(per) {
      var t = M(), k = RANG_OPTION[PERIODE_OPTION[per]], tgt = cibleObjectif(per);
      return k !== undefined && k === t.rangObjectif - 1 && !!tgt && options(per).some(function (y) { return y[0] === tgt; });
    }
    function choix(per) {
      var o = options(per), x = choixGarde(per);
      var i = x ? o.map(function (y) { return y[0]; }).indexOf(x) : -1;
      return i === -1 ? (o.length > 1 ? 1 : 0) : i;
    }
    function setChoix(per, i) {
      var o = options(per);
      if (!o[i]) return;
      st.choix[st.metier] = st.choix[st.metier] || {};
      st.choix[st.metier][PERIODE_OPTION[per]] = o[i][0];
      store.set("parcours.choix", st.choix);
      if (session && c) c.from("profils").update({ parcours_choix: st.choix }).eq("id", pr.id).then(function (r) {
        if (r.error) toast("Ton choix n'a pas pu être enregistré : " + r.error.message); else pr.parcours_choix = st.choix;
      });
    }
    function cible(per) { var o = options(per); return o.length ? o[choix(per)][0] : ""; }
    function savoirs() {
      var noms = (limite ? [] : (M().savoirs || M().manque || [])).concat(SAVOIRS_COMMUNS);
      return noms.map(function (n) {
        var e = st.elements.filter(function (x) { return x.categorie === "savoir" && x.titre === n; })[0];
        return { titre: n, statut: e ? e.statut : "a_travailler", id: e ? e.id : null };
      });
    }
    function avis() { return avisObjectif(POSTES[st.poste], groupe, st.annee, st.elements, savoirs()); }
    function statutAnnee(a) {
      if (a.id === "EMPLOI") return st.annee === "diplome" ? "en-cours" : "objectif";
      var ords = a.periodes.map(function (p) { return ORDRE_ETAPES[p]; });
      if (Math.max.apply(null, ords) < st.cur) return "faite";
      if (Math.min.apply(null, ords) <= st.cur) return "en-cours";
      return "a-venir";
    }

    /* Recommandations : stage aux dates prévues, savoir-faire au plus tôt, réseau, une formation par semestre au maximum,
       anglais et orthographe, et toujours quelque chose à faire. Trois actions à la fois, pas plus. */
    function recommandations() {
      var out = [], now = new Date(), av = avis(), sav = savoirs(), t = M(), r = t.theorique ? (t.poste.famille.ressources || {}) : (POSTES["ma-mid"].famille.ressources || {});
      var plan = planifiables()[0];
      if (limite) {
        /* Socle commun : rien qui dépende du métier visé */
      } else if (st.annee === "diplome") {
        out.push({ cat: "stage", per: "CDI", prio: 100, titre: "Décrocher ton premier poste : " + cible("CDI"), detail: "Candidatures ciblées et relances de ton réseau, chaque semaine", quand: "Maintenant" });
      } else if (plan) {
        var d0 = st.cal.debuts[plan], dans = moisEntre(now, d0);
        out.push({ cat: "stage", per: plan, prio: dans <= 6 ? 100 : (dans <= 9 ? 72 : 35),
          titre: "Décrocher ton stage " + STAGE_DE[plan] + " : " + cible(plan),
          detail: "Début prévu " + st.cal.periodes[plan] + " · candidatures " + (dans <= 6 ? "à envoyer maintenant" : "à partir de " + moisAnnee(new Date(d0.getFullYear(), d0.getMonth() - 6, 1))),
          quand: dans <= 6 ? "Maintenant" : moisAnnee(new Date(d0.getFullYear(), d0.getMonth() - 6, 1)) });
      }
      if (!limite) sav.filter(function (x) { return x.statut !== "maitrise"; }).slice(0, 2).forEach(function (x, i) {
        out.push({ cat: "savoir", savoir: x.titre, prio: i === 0 ? 85 : 62, titre: "Maîtriser : " + x.titre,
          detail: "Au plus tôt : ça sert à chaque entretien, inutile de l'étaler sur plusieurs années", quand: "Ce mois-ci" });
      });
      var cible1 = limite ? 2 : (av.base >= 0.6 ? 2 : (av.base >= 0.35 ? 3 : 5));
      var recents = st.elements.filter(function (e) { return e.categorie === "networking" && e.created_at && (now - new Date(e.created_at)) < 30 * 864e5; })
        .reduce(function (n, e) { return n + (Number(e.personnes) || 1); }, 0);
      if (recents < cible1) out.push({ cat: "networking", prio: limite ? 70 : (av.base < 0.35 ? 80 : 55), nb: cible1 - recents,
        titre: "Contacter " + (cible1 - recents) + (cible1 - recents > 1 ? " personnes bien ciblées" : " personne bien ciblée") + " ce mois-ci",
        detail: limite ? "Anciens de ton école ou professionnels du métier que tu vises : un mail court, puis une relance à 10 jours." : "Un mail court, puis une relance à 10 jours. Pour les grands événements, guette les annonces de l'école et des cabinets.", quand: "Ce mois-ci" });
      var sem = now.getMonth() >= 8 || now.getMonth() === 0 ? "S1" : "S2";
      var formSem = st.elements.some(function (e) {
        if (e.categorie !== "formation" || !e.created_at) return false;
        var d = new Date(e.created_at), s2 = d.getMonth() >= 8 || d.getMonth() === 0 ? "S1" : "S2";
        return s2 === sem && Math.abs(now - d) < 200 * 864e5;
      });
      if (limite) out.push({ cat: "linkedin", prio: 60, titre: "Soigner ton profil LinkedIn", detail: "Photo, titre clair, expériences et compétences : c'est la première chose que regarde un recruteur", quand: "Cette semaine" });
      if (!formSem && !limite) {
        var faitsF = st.elements.filter(function (e) { return e.categorie === "formation"; }).map(function (e) { return norm(e.titre); });
        var prop = [["Livre", "Lire " + r.livre, r.livre], ["Formation payante", "Suivre " + r.fr, r.fr], ["Formation payante", "Préparer " + r.intl, r.intl]].filter(function (x) {
          return x[2] && !faitsF.some(function (f) { return f && norm(x[2]).indexOf(f) !== -1; });
        })[0];
        if (prop) out.push({ cat: "formation", sous: prop[0], prefill: prop[2], livre: prop[0] === "Livre" ? prop[2] : null, prio: 45, titre: prop[1], detail: "Une seule formation par semestre, complémentaire de ce que tu sais déjà", quand: "Ce semestre" });
      }
      var certs = st.elements.filter(function (e) { return e.categorie === "certificat"; });
      if (!certs.some(function (e) { return /anglais|toeic|toefl|ielts/i.test((e.sous_type || "") + " " + e.titre); }))
        out.push({ cat: "certificat", sous: "Anglais (TOEIC, TOEFL, IELTS…)", prefill: "TOEIC", prio: limite ? 90 : plan && moisEntre(now, st.cal.debuts[plan]) <= 9 ? 58 : 40, titre: "Passer le TOEIC (ou un équivalent)", detail: "Score demandé par la plupart des recruteurs", quand: "Avant tes candidatures" });
      if (!certs.some(function (e) { return /fran|voltaire/i.test((e.sous_type || "") + " " + e.titre); }))
        out.push({ cat: "certificat", sous: "Français (Voltaire…)", prefill: "Certificat Voltaire", prio: limite ? 80 : 30, titre: "Passer le certificat Voltaire", detail: "Une orthographe solide se voit dans chaque mail et chaque CV", quand: "Cette année" });
      var maitrise = sav.filter(function (x) { return x.statut === "maitrise"; })[0];
      out.push({ cat: "revision", prio: 12, titre: "Réviser les bases" + (maitrise ? " : " + maitrise.titre : ""), detail: "Garder le niveau entre deux candidatures", quand: "Chaque semaine" });
      out.push({ cat: "relance", prio: 11, titre: "Entretenir ton réseau", detail: "Donner des nouvelles à une personne déjà rencontrée", quand: "Chaque mois" });
      return out.sort(function (a, b) { return b.prio - a.prio; });
    }

    var STATUTS = { faite: ico("check") + "Faite", "en-cours": "En cours", "a-venir": "À venir", objectif: ico("target") + "Objectif" };

    function renderBandeau() {
      if (apercu) return;
      var b = $("#bandeau-parcours");
      if (!b) {
        var head = $(".page-head");
        if (!head) return;
        head.insertAdjacentHTML("afterend", '<section class="glass card demo-bandeau" id="bandeau-parcours"></section>');
        b = $("#bandeau-parcours");
      }
      var t = M();
      if (limite) {
        b.innerHTML = '<span class="bubble">' + svg("hourglass", 22) + "</span><div><strong>Ton parcours sur mesure est en préparation</strong>" +
          '<span class="muted">L\'équipe Hive le prépare pour ton objectif' + (metierRenseigne(pr.metier_vise) ? " : " + esc(pr.metier_vise) : "") +
          ". Il s'ouvre dès que ton compte est validé. En attendant, voici les bases utiles dans tous les métiers.</span></div>";
        b.hidden = false;
      } else if (inconnu && !store.get("parcours.poste", null)) {
        b.innerHTML = '<span class="bubble">' + svg("hourglass", 22) + "</span><div><strong>Ton parcours « " + esc(inconnu) + " » est en cours de construction</strong>" +
          '<span class="muted">L\'équipe Hive le construit avec toi. Pour découvrir comment Hive t\'accompagne, voici un parcours exemple en M&A.</span></div><span class="soon-tag">En construction</span>';
        b.hidden = false;
      } else if (t.theorique && statutPoste(POSTES[st.poste]) === "relu") {
        b.innerHTML = '<span class="bubble">' + svg("check", 22) + "</span><div><strong>Parcours relu par des professionnels</strong>" +
          '<span class="muted">Les moments et les voies d\'accès ont été validés par des professionnels du métier, pour une école du ' + esc(libGroupe(groupe)) + ".</span></div><span class=\"soon-tag\">Relu</span>";
        b.hidden = false;
      } else if (t.theorique) {
        b.innerHTML = '<span class="bubble">' + svg("info", 22) + "</span><div><strong>Parcours en cours de construction</strong>" +
          '<span class="muted">Calculé pour une école du ' + esc(libGroupe(groupe)) + " à partir de la base Hive. Il se précise avec tes retours.</span></div><span class=\"soon-tag\">En construction</span>";
        b.hidden = false;
      } else b.hidden = true;
    }

    function renderActions() {
      var recos = recommandations(), av = avis();
      var heures = av.base >= 0.6 ? 2 : (av.base >= 0.35 ? 3 : 4);
      $("#charge").textContent = "Environ " + heures + " h par semaine suffisent";
      function carte(x, i) {
        var faisable = ["stage", "savoir", "networking", "formation", "certificat"].indexOf(x.cat) !== -1;
        return '<article class="action-carte">' +
          (faisable ? '<input type="checkbox" class="action-carte__case" data-action-faite="' + i + '" aria-label="' + esc("C'est fait : " + x.titre) + '">' : '<span class="action-carte__puce" aria-hidden="true"></span>') +
          '<div class="action-carte__texte"><strong>' + esc(x.titre) + '</strong><span class="muted">' + esc(x.detail) +
          (x.livre ? ' · <a class="lien-livre" href="' + esc(lienAmazon(x.livre)) + '" target="_blank" rel="sponsored nofollow noopener" data-clic="livre" data-clic-libelle="' + esc(x.livre) + '">Voir le livre sur Amazon</a> <small>(lien partenaire)</small>' : "") + "</span></div>" +
          '<span class="action-carte__quand">' + esc(x.quand) + "</span></article>";
      }
      var faitesSemaine = st.elements.filter(function (e) { return e.created_at && (Date.now() - new Date(e.created_at)) < 7 * 864e5; }).length;
      $("#semaine-texte").textContent = faitesSemaine ? faitesSemaine + (faitesSemaine > 1 ? " actions faites cette semaine" : " action faite cette semaine") : "Coche une action dès qu'elle est faite";
      $("#semaine-barre").style.width = Math.min(100, Math.round(faitesSemaine / 3 * 100)) + "%";
      st.recos = recos;
      $("#actions").innerHTML = recos.slice(0, 3).map(function (x, i) { return carte(x, i); }).join("");
      $("#objectifs").innerHTML = recos.map(function (x, i) { return carte(x, i); }).join("");
      $("#actions").hidden = st.toutes;
      $("#objectifs").hidden = !st.toutes;
      $("#voir-objectifs").textContent = st.toutes ? "Revenir aux 3 prioritaires" : "Voir toutes les recommandations (" + recos.length + ")";
      $("#voir-objectifs").setAttribute("aria-expanded", String(st.toutes));
      if (typeof sauverAFaire === "function") sauverAFaire();
    }

    function renderHead() {
      var t = M();
      $("#metier").textContent = t.titre;
      var detail = (t.moment ? accesTxt(t.moment, t.groupe || groupe) + " · " : "") +
        (t.avance ? "Ton avis « Réaliste » l'avance d'une période dans ton plan · " : "") +
        (t.theorique ? t.niveau + " · Repli : " + t.repli : "Repli : " + t.repli + (t.salaire ? " · " + t.salaire : "")) +
        " · Calculé pour : " + ANNEE_COURT[st.annee];
      var av = avis();
      $("#jauge").innerHTML = (inconnu && !store.get("parcours.poste", null) ? '<p class="help">Avis calculé sur le parcours exemple en M&amp;A : le tien est en cours de construction.</p>' : "") + anneauHtml(av);
      $("#pourquoi").innerHTML = pourquoiHtml(av, detail);
    }

    function resumeLigne(e) {
      var po = POSTES[e.poste_id];
      return [e.sous_type, e.structure, e.personnes ? e.personnes + (e.personnes > 1 ? " personnes" : " personne") : "", po ? "≈ " + po.libelle : ""].filter(Boolean).join(" · ");
    }
    /* Frise (19/12) : « Avant la L3 » et « Après le M2 » accueillent les parcours atypiques (prépa, licence, 2e master, emploi intermédiaire) ;
       « Premier emploi » reste l'objectif : on n'y met que le poste visé une fois décroché. */
    var NOEUDS = ["avant", "L3", "M1", "C1", "C2", "M2", "APRES", "CDI"];
    var INTERCALAIRES = ["avant", "APRES"];
    var ANNEE_DE = { avant: "AVANT", L3: "L3", M1: "M1", C1: "CES", C2: "CES", M2: "M2", APRES: "APRES", CDI: "EMPLOI" };
    var NOM_NOEUD = { avant: "Avant la L3", L3: "L3", M1: "M1", C1: "Césure P1", C2: "Césure P2", M2: "M2", APRES: "Après le M2", CDI: "Premier emploi" };
    var STATUT_TXT = { faite: "Faite", "en-cours": "En cours", "a-venir": "À venir", objectif: "Objectif" };
    function statutNoeud(p) {
      if (p === "CDI") return st.annee === "diplome" ? "en-cours" : "objectif";
      var o = ORDRE_ETAPES[p];
      return o < st.cur ? "faite" : (o === st.cur ? "en-cours" : "a-venir");
    }
    function aPlanifier(p) { return p === "CDI" || (PERIODES_STAGE.indexOf(p) !== -1 && ORDRE_ETAPES[p] >= st.cur && !stagesDe(p).length); }
    function resumeNoeud(p) {
      var sg = PERIODES_STAGE.indexOf(p) !== -1 ? stagesDe(p) : [];
      if (INTERCALAIRES.indexOf(p) !== -1) {
        var ix = st.elements.filter(function (e) { return e.periode === p && e.categorie !== "savoir"; });
        var nx = ix.filter(function (e) { return e.categorie === "stage"; }).length, fx = ix.filter(function (e) { return e.categorie === "formation"; }).length, ox = ix.length - nx - fx;
        return [nx ? nx + (nx > 1 ? " expériences" : " expérience") : "", fx ? fx + (fx > 1 ? " formations" : " formation") : "", ox ? ox + " autre" + (ox > 1 ? "s" : "") : ""].filter(Boolean).join(" · ") || "Rien d'enregistré";
      }
      if (sg.length) return (ORDRE_ETAPES[p] >= st.cur ? "Signé : " : "") + sg[0].titre + (sg[0].structure ? " · " + sg[0].structure : "");
      var els = st.elements.filter(function (e) { return e.periode === p && e.categorie !== "savoir"; });
      var n = ["formation", "networking", "certificat"].map(function (k) {
        var x = els.filter(function (e) { return e.categorie === k; });
        if (!x.length) return "";
        if (k === "networking") { var q = x.reduce(function (m, e) { return m + (Number(e.personnes) || 1); }, 0); return q + (q > 1 ? " contacts" : " contact"); }
        return x.length + " " + (k === "formation" ? (x.length > 1 ? "formations" : "formation") : (x.length > 1 ? "certificats" : "certificat"));
      }).filter(Boolean).join(" · ");
      return n || (statutNoeud(p) === "faite" ? "Rien d'enregistré" : (p === "M1" ? "Année de cours" : "En cours"));
    }
    function renderAnnees() {
      var k0 = Math.max(0, NOEUDS.indexOf(st.sel));
      $("#annees").style.gridTemplateColumns = NOEUDS.map(function (p) { return INTERCALAIRES.indexOf(p) !== -1 ? "minmax(0, 0.75fr)" : "minmax(0, 1fr)"; }).join(" ");
      $("#annees").innerHTML = NOEUDS.map(function (p, k) {
        var s = statutNoeud(p);
        var tete = '<span class="frise__point" aria-hidden="true">' + (s === "faite" ? ico("check") : (s === "objectif" ? ico("target") : "")) + "</span>" +
          '<span class="year__label">' + esc(NOM_NOEUD[p]) + '</span><span class="year__status">' + STATUT_TXT[s] + "</span>";
        var ordre = ' style="order:' + 2 * k + '"';
        if (aPlanifier(p)) {
          var o = options(p), i = choix(p);
          return '<button type="button" class="year frise__noeud year--' + s + '" data-periode="' + p + '" aria-pressed="' + (st.sel === p) + '"' + ordre + ">" + tete +
            (o.length ? '<span class="frise__choix">' + esc(o[i][0]) + '</span><span class="brick__level">' + esc(niveauOpt(o, i)) + "</span>" : "") +
            (estRealiste(p) ? '<span class="tag tag--realiste">' + ico("target") + "Objectif réaliste</span>" : "") +
            (st.retours[PERIODES[p].label] ? '<span class="tag tag--retour">Message envoyé</span>' : "") + "</button>";
        }
        return '<button type="button" class="year frise__noeud year--' + s + ' year--ouvrable' + (INTERCALAIRES.indexOf(p) !== -1 ? " year--intercalaire" : "") + '" data-annee="' + ANNEE_DE[p] + '"' + ordre +
          ' aria-label="' + esc(NOM_NOEUD[p] + " : voir et compléter ce que tu as fait") + '">' + tete +
          '<span class="brick frise__choix">' + esc(resumeNoeud(p)) + '</span><span class="year__ouvrir">' + ico("plus") + "Compléter</span></button>";
      }).join("");
      /* Sur téléphone, la période ouverte s'affiche juste sous son point de la frise */
      $("#options").style.order = 2 * k0 + 1;
      $("#stage").style.order = 2 * k0 + 1;
    }

    function renderOptions() {
      var p = st.sel, o = options(p), i = choix(p);
      if (!o.length) { $("#options-contenu").innerHTML = ""; $("#options").hidden = true; return; }
      $("#options").hidden = false;
      var signable = p !== "CDI" && !stagesDe(p).length, maintenant = ORDRE_ETAPES[p] === st.cur;
      var t = M(), tgt = cibleObjectif(p), garde = o.length > 3 ? " Tu avais choisi une autre option : elle reste ton choix tant que tu ne la changes pas." : "";
      var note = estRealiste(p)
        ? '<p class="periode__note">' + ico("target") + "<span><strong>Ton objectif devient réaliste ici : Hive te le conseille dès " + esc(PERIODE_DES[p]) + ".</strong> " +
          (t.avance ? "Une période plus tôt que prévu pour ton école, grâce à ton travail (avis Hive « Réaliste »)." : "C'est le moment où il devient réaliste depuis une école du " + esc(libGroupe(t.groupe || groupe)) + ".") + garde + "</span></p>"
        : (estTenter(p) ? '<p class="periode__note">' + ico("target") + "<span><strong>Tu peux déjà tenter ton objectif.</strong> Sélectif à ce stade, il devient réaliste " +
          esc(MOMENT_TXT[PERIODE_DE_CLE[t.realiste]] || MOMENT_TXT[t.moment] || "plus tard") + "." + garde + "</span></p>" : (garde ? '<p class="periode__note"><span>' + garde.trim() + "</span></p>" : ""));
      $("#options-contenu").innerHTML =
        '<div class="section-head"><h3>' + esc(PERIODES[p].label) + " : tes " + o.length + " options</h3><span class=\"muted\">" + esc(st.cal.periodes[p]) + "</span></div>" + note +
        '<div class="levels levels--stack" style="--n:' + o.length + '">' + o.map(function (x, k) {
          return '<button type="button" class="level' + (x[0] === tgt ? " level--objectif" : "") + '" data-choix="' + k + '" aria-pressed="' + (k === i) + '"><small>' + esc(niveauOpt(o, k)) + (k === i && !x[2] ? " · ton choix" : "") + "</small><strong>" + esc(x[0]) + "</strong><span>" + esc(x[1]) + "</span></button>";
        }).join("") + "</div>" +
        '<div class="periode__actions">' +
        (signable ? '<button type="button" class="btn btn--sm" data-stage-open>J\'ai signé ce stage</button>' : "") +
        (maintenant ? '<button type="button" class="btn btn--sm btn--ghost" data-annee="' + ANNEE_DE[p] + '">Ajouter ce que j\'ai fait</button>' : "") +
        (p !== "CDI" ? '<button type="button" class="link-btn link-btn--dark" data-retour-periode="' + p + '">Ça ne se passe pas comme prévu ?</button>' : "") + "</div>";
    }

    function renderEchelle() {
      var t = M(), faitsIds = st.elements.filter(function (e) { return e.categorie === "stage" && e.poste_id; }).map(function (e) { return e.poste_id; });
      var faitsLib = faitsIds.map(function (id) { return POSTES[id] ? POSTES[id].libelle : ""; });
      $("#echelle-titre").textContent = "L'échelle d'accès " + pourTrack(t);
      $("#echelle").innerHTML = t.echelle.map(function (rg, k) {
        var done = t.theorique ? faitsLib.indexOf(rg[1]) !== -1 : faitsIds.some(function (id) { return ECHELLE_MA[id] === rg[0]; });
        var goal = rg[0] === t.cibleEchelle;
        return '<li class="' + (done ? "is-done" : "") + (goal ? " is-goal" : "") + '"><span class="ladder__n">' + (k + 1) + "</span>" +
          '<span class="ladder__text"><strong>' + esc(rg[1]) + '</strong><span class="muted">' + esc(rg[2]) + "</span></span>" +
          (done ? '<span class="tag tag--fill">' + ico("check") + "Fait</span>" : (goal ? '<span class="tag">Ton objectif</span>' : "")) + "</li>";
      }).join("");
    }

    function renderSavoirs() {
      var sv = savoirs(), ok = sv.filter(function (x) { return x.statut === "maitrise"; }).length, ratio = ok / sv.length;
      var nbMetier = Math.max(0, sv.length - SAVOIRS_COMMUNS.length), C = 150.8, d = Math.round(ratio * C * 10) / 10;
      function pastille(x, i) {
        var k = Math.max(0, STATUTS_SAVOIR.map(function (s) { return s[0]; }).indexOf(x.statut)), lib = STATUTS_SAVOIR[k][1];
        return '<button type="button" class="savoir-btn pastille pastille--' + x.statut + '" data-savoir="' + i + '" aria-label="' + esc(x.titre + " : " + lib.toLowerCase() + ". Touche pour changer.") + '">' +
          '<span class="savoirs__nom">' + esc(x.titre) + '</span><span class="pastille__etat">' + esc(lib) + "</span></button>";
      }
      $("#savoirs-contenu").innerHTML = '<div class="entretiens__tete">' +
        '<svg class="anneau anneau--petit" width="60" height="60" viewBox="0 0 60 60" role="img" aria-label="' + ok + " savoir-faire maîtrisés sur " + sv.length + '">' +
        '<circle cx="30" cy="30" r="24" class="anneau__fond"></circle><circle cx="30" cy="30" r="24" class="anneau__val" stroke-dasharray="' + d + " " + C + '" transform="rotate(-90 30 30)"></circle>' +
        '<text x="30" y="35" text-anchor="middle" class="anneau__score">' + ok + "/" + sv.length + "</text></svg>" +
        '<div><h2 id="savoirs-titre">Prêt pour les entretiens ?</h2><p class="sub">' + ok + (ok > 1 ? " savoir-faire maîtrisés sur " : " savoir-faire maîtrisé sur ") + sv.length + " · " +
        (ratio >= 0.8 ? "prêt pour les entretiens" : (ratio >= 0.4 ? "presque prêt" : "à préparer en priorité")) + "</p></div></div>" +
        (nbMetier ? '<p class="eyebrow">Techniques du métier</p><div class="pastilles">' + sv.slice(0, nbMetier).map(pastille).join("") + "</div>" : "") +
        '<p class="eyebrow">Pour tous les métiers</p><div class="pastilles">' + sv.slice(nbMetier).map(function (x, j) { return pastille(x, j + nbMetier); }).join("") + "</div>" +
        seuilsLangues() +
        '<p class="help">Touche une pastille pour changer son état : à travailler, en cours, maîtrisé.</p>';
    }
    /* Seuils de langue (piliers.js) affichés près des savoir-faire anglais et orthographe */
    function seuilsLangues() {
      var L = PIL && PIL.langues;
      if (!L) return "";
      return '<p class="help seuils-langues">' + ico("check") + "<span>Repères : " + Object.keys(L).map(function (k) {
        return k + " " + L[k].min + " minimum, " + L[k].bon + " bon niveau";
      }).join(" · ") + ".</span></p>";
    }

    /* Ta préparation (sujet du 04/12) : les 6 piliers du poste visé (piliers.js), la cible et la progression tirée de parcours_elements.
       Postes « source: hive » : propositions affichées pareil. Compte non validé ou visiteur : rien (socle commun seulement). */
    function renderPreparation() {
      var box = $("#preparation");
      if (!box) return;
      var pp = PIL && PIL.postes && PIL.postes[st.poste], po = POSTES[st.poste];
      if (apercu || limite || !pp || !po) { box.hidden = true; box.innerHTML = ""; return; }
      box.hidden = false;
      var N = PIL.normes, fam = (PIL.familles || {})[po.famille.id] || {}, els = st.elements;
      function somme(l) { return l.reduce(function (n, e) { return n + (Number(e.personnes) || 1); }, 0); }
      function fait(liste, titre) {
        var t = norm(String(titre).split("(")[0]).trim();
        return liste.some(function (e) { var x = norm(e.titre || "").trim(); return x.length >= 4 && (x.indexOf(t) !== -1 || t.indexOf(x) !== -1); });
      }
      var net = els.filter(function (e) { return e.categorie === "networking"; });
      var evts = net.filter(function (e) { return e.sous_type === "Événement"; });
      var rh = net.filter(function (e) { return e.sous_type === NET_RH; });
      var ops = net.filter(function (e) { return e.sous_type !== "Événement" && e.sous_type !== NET_RH; });
      var forms = els.filter(function (e) { return e.categorie === "formation"; });
      var livres = forms.filter(function (e) { return e.sous_type === "Livre"; });
      var autresF = forms.filter(function (e) { return e.sous_type !== "Livre"; });
      var maitr = maitrisesPoste();
      /* 2 événements par semestre (sujet 8) : ceux du poste puis ceux de sa famille, et on avance de 2 à chaque semestre
         (semestre 1 : septembre à janvier, semestre 2 : février à août) */
      var poolEv = (pp.evenements || []).concat(fam.evenements || []).filter(function (x, k, l) { return !/\?\s*$/.test(x) && l.indexOf(x) === k; });
      var nEv = Math.min(N.evenementsParSemestre || 2, poolEv.length), auj = new Date(), mo = auj.getMonth();
      var semestre = (mo >= 8 ? auj.getFullYear() : auj.getFullYear() - 1) * 2 + (mo >= 1 && mo <= 7 ? 1 : 0);
      var propEv = [];
      for (var k = 0; k < nEv; k++) propEv.push(poolEv[(semestre * nEv + k) % poolEv.length]);
      st.pil = { livres: pp.livres || [], formations: pp.formations || [], evenements: propEv };
      function cibleTxt(c) { return Array.isArray(c) ? c[0] + " à " + c[1] : String(c); }
      function pilier(cle, titre, n, cible, corps, conseil, bouton) {
        var mini = Array.isArray(cible) ? cible[0] : cible, pct = Math.min(100, Math.round(n / mini * 100));
        return '<article class="pilier' + (n >= mini ? " pilier--ok" : "") + '" data-pilier="' + cle + '">' +
          '<div class="pilier__tete"><h3>' + esc(titre) + '</h3><span class="pilier__compte">' + (n >= mini ? ico("check") : "") + "<b>" + n + "</b> / " + esc(cibleTxt(cible)) + "</span></div>" +
          '<div class="progress" role="progressbar" aria-label="' + esc(titre) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><div style="width:' + pct + '%"></div></div>' +
          corps + (conseil ? '<p class="help pilier__conseil">' + conseil + "</p>" : "") + (bouton || "") + "</article>";
      }
      function ligne(titreHtml, ok, attr) {
        return "<li" + (ok ? ' class="is-fait"' : "") + ">" + (ok ? ico("check") : "") + "<span>" + titreHtml + "</span>" +
          (ok ? "" : '<button type="button" class="link-btn link-btn--dark" ' + attr + ">C'est fait</button>") + "</li>";
      }
      var statutLib = {}; STATUTS_SAVOIR.forEach(function (x) { statutLib[x[0]] = x[1]; });
      var cartes = [
        pilier("maitrise", "Maîtrise technique", maitr.filter(function (x) { return x.statut === "maitrise"; }).length, N.maitrises,
          '<div class="pastilles">' + maitr.map(function (x, i) {
            return '<button type="button" class="savoir-btn pastille pastille--' + x.statut + '" data-pil-savoir="' + i + '" aria-label="' + esc(x.titre + " : " + statutLib[x.statut].toLowerCase() + ". Touche pour changer.") + '">' +
              '<span class="savoirs__nom">' + esc(x.titre) + '</span><span class="pastille__etat">' + esc(statutLib[x.statut]) + "</span></button>";
          }).join("") + "</div>",
          esc(PIL.conseils.technique) + (pp.formations[0] ? " Formation : " + aSite(pp.formations[0], "formation") + "." : "") + (pp.livres[0] ? " Livre : " + aLivre(pp.livres[0]) + "." : "")),
        pilier("operationnels", "Networking opérationnel", somme(ops), N.operationnels,
          fam.operationnels ? '<p class="muted">Qui contacter : ' + esc(fam.operationnels) + ".</p>" : "", esc(PIL.conseils.reseau),
          '<button type="button" class="btn btn--ghost btn--sm" data-pil-ajout="ops">Ajouter un échange</button>'),
        pilier("rh", "Networking RH", somme(rh), N.rh,
          fam.rh ? '<p class="muted">Qui contacter : ' + esc(fam.rh) + ".</p>" : "", "",
          '<button type="button" class="btn btn--ghost btn--sm" data-pil-ajout="rh">Ajouter un échange RH</button>'),
        pilier("livres", "Livres", livres.length, N.livres,
          '<ul class="pilier__liste">' + st.pil.livres.map(function (t, i) { return ligne(aLivre(t), fait(livres, t), 'data-pil-livre="' + i + '"'); }).join("") + "</ul>", ""),
        pilier("formations", "Formations", autresF.length, N.formations,
          '<ul class="pilier__liste">' + st.pil.formations.map(function (t, i) { return ligne(aSite(t, "formation"), fait(autresF, t), 'data-pil-formation="' + i + '"'); }).join("") + "</ul>", ""),
        pilier("evenements", "Événements", evts.length, N.evenements,
          '<p class="eyebrow">Ce semestre</p><ul class="pilier__liste">' + propEv.map(function (t, i) { return ligne(aSite(t, "evenement"), fait(evts, t), 'data-pil-evenement="' + i + '"'); }).join("") + "</ul>",
          "Exemples : ça dépend du lieu. " + (N.evenementsParSemestre || 2) + " événements proposés par semestre. " +
          '<a href="explorer.html?type=' + encodeURIComponent("Événements") + '">Tous les événements pour ton objectif</a>')
      ];
      var atteints = cartes.filter(function (h) { return h.indexOf("pilier--ok") !== -1; }).length;
      box.innerHTML = '<div class="section-head"><h2 id="preparation-titre">Ta préparation</h2><span class="muted">' + atteints + " pilier" + (atteints > 1 ? "s" : "") + " sur 6 atteint" + (atteints > 1 ? "s" : "") + "</span></div>" +
        '<p class="sub">Six piliers pour arriver prêt aux candidatures « ' + esc(po.libelle) + " » : la cible, et où tu en es.</p>" +
        '<div class="piliers">' + cartes.join("") + "</div>";
    }
    function maitrisesPoste() {
      var pp = PIL && PIL.postes && PIL.postes[st.poste];
      return (pp ? pp.maitrises : []).map(function (n) {
        var e = st.elements.filter(function (x) { return x.categorie === "savoir" && x.titre === n; })[0];
        return { titre: n, statut: e ? e.statut : "a_travailler", id: e ? e.id : null };
      });
    }

    /* Dates clés : seulement quand elles existent, dans la période qui arrive */
    function renderDates() {
      var t = M(), box = $("#dates");
      var MOIS = ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."];
      var d0 = st.cal.debuts.C1, debutMois = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
      var dates = (!t.theorique && t.dates && st.sel === "C1" && ORDRE_ETAPES.C1 > st.cur ? t.dates : []).map(function (d) {
        return { quand: new Date(d0.getFullYear(), d0.getMonth() + d[0], 1), titre: d[1], detail: d[2] };
      }).filter(function (x) { return x.quand >= debutMois; });
      if (!dates.length) { box.innerHTML = ""; box.hidden = true; return; }
      box.hidden = false;
      box.innerHTML = '<p class="eyebrow">Dates clés</p><div class="dates">' + dates.map(function (x) {
        return '<div class="date"><span class="date__day"><b>' + MOIS[x.quand.getMonth()] + "</b><small>" + x.quand.getFullYear() + "</small></span><span><strong>" + esc(x.titre) + '</strong><span class="muted">' + esc(x.detail) + "</span></span></div>";
      }).join("") + "</div>";
    }

    function renderAll() {
      calculer();
      renderBandeau(); renderActions(); renderHead(); renderAnnees(); renderOptions(); renderEchelle(); renderSavoirs(); renderPreparation(); renderDates();
    }

    /* Fenêtre : résumé d'une année, ajout et modification d'un élément, signalement */
    var dlg = document.createElement("dialog");
    dlg.className = "dialog";
    document.body.appendChild(dlg);
    function fermerDlg() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
    function ouvrirDlg(html) { dlg.innerHTML = html; if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); } }
    function teteDlg(eyebrow, titre) {
      return '<div class="dialog__head"><div><div class="eyebrow">' + esc(eyebrow) + "</div><h2>" + esc(titre) + "</h2></div>" +
        '<button type="button" class="icon-btn" data-fermer aria-label="Fermer">' + svg("close", 18) + "</button></div>";
    }
    function anneeDe(per) { return ANNEES_PARCOURS.filter(function (a) { return a.periodes.indexOf(per) !== -1; })[0]; }

    function resumeAnnee(aid) {
      var a = ANNEES_PARCOURS.filter(function (x) { return x.id === aid; })[0], s = statutAnnee(a);
      var els = st.elements.filter(function (e) { return a.periodes.indexOf(e.periode) !== -1 && e.categorie !== "savoir"; });
      if (aid === "EMPLOI") {
        var obt = els.filter(function (e) { return e.categorie === "stage"; });
        ouvrirDlg('<div class="dialog__inner">' + teteDlg("Premier emploi", "Ton objectif") +
          '<p class="sub">Le premier emploi, c\'est le poste que tu vises. Ajoute-le ici seulement quand tu l\'as décroché. Les emplois, formations ou 2e master entre ton M2 et ce poste vont dans « Après le M2 ».</p>' +
          (obt.length ? '<ul class="histo__liste">' + obt.map(function (e) {
            return '<li><div><strong>' + esc(e.titre) + "</strong>" + (resumeLigne(e) ? '<span class="muted">' + esc(resumeLigne(e)) + "</span>" : "") + "</div>" +
              '<div class="histo__actions"><button type="button" class="link-btn link-btn--dark" data-modifier="' + esc(e.id) + '">Modifier</button>' +
              '<button type="button" class="link-btn link-btn--danger" data-retirer="' + esc(e.id) + '" data-annee="EMPLOI">Retirer</button></div></li>';
          }).join("") + "</ul>" : "") +
          '<div class="pack__actions"><button type="button" class="btn" data-ajout="stage" data-annee="EMPLOI">' + ico("target") + "J'ai décroché ce poste</button>" +
          '<button type="button" class="btn btn--ghost" data-annee-ouvrir="APRES">Ajouter dans « Après le M2 »</button></div></div>');
        return;
      }
      ouvrirDlg('<div class="dialog__inner">' + teteDlg(a.label + " · " + st.cal.annees[aid], s === "faite" ? "Ce que tu as fait" : "Ce que tu fais cette année") +
        '<p class="sub">Un oubli ? Ajoute-le : chaque expérience, formation ou rencontre compte dans ton parcours et dans l\'avis Hive.' + (session ? "" : " En visite, c'est gardé sur cet appareil seulement.") + "</p>" +
        Object.keys(CATEGORIES).map(function (cat) {
          var C = CATEGORIES[cat], list = els.filter(function (e) { return e.categorie === cat; });
          return '<section class="histo"><div class="histo__tete">' + ico(C.icone) + "<h3>" + esc(C.nom) + "</h3>" +
            '<button type="button" class="link-btn link-btn--dark" data-ajout="' + cat + '" data-annee="' + aid + '">' + ico("plus") + "Ajouter</button></div>" +
            (list.length ? '<ul class="histo__liste">' + list.map(function (e) {
              return '<li><div><strong>' + esc(e.titre) + "</strong>" + (resumeLigne(e) ? '<span class="muted">' + esc(resumeLigne(e)) + "</span>" : "") +
                (e.detail ? '<span class="muted">' + esc(e.detail) + "</span>" : "") + "</div>" +
                '<div class="histo__actions"><button type="button" class="link-btn link-btn--dark" data-modifier="' + esc(e.id) + '">Modifier</button>' +
                '<button type="button" class="link-btn link-btn--danger" data-retirer="' + esc(e.id) + '" data-annee="' + aid + '">Retirer</button></div></li>';
            }).join("") + "</ul>" : '<p class="muted histo__vide">Rien pour l\'instant.</p>') + "</section>";
        }).join("") + "</div>");
    }

    function formElement(cat, per, e, prefill) {
      var C = CATEGORIES[cat], a = anneeDe(per) || ANNEES_PARCOURS[1];
      e = e || {}; prefill = prefill || {};
      var pers = a.periodes.filter(function (p) { return p !== "CDI"; });
      var val2 = function (v) { return v ? ' value="' + esc(v) + '"' : ""; };
      ouvrirDlg('<form class="dialog__inner" id="form-element" novalidate data-cat="' + cat + '" data-id="' + esc(e.id || "") + '" data-retour-annee="' + (prefill.depuisAction ? "" : a.id) + '">' +
        teteDlg(a.label + " · " + st.cal.annees[a.id], (e.id ? "Modifier " : "Ajouter ") + C.un) +
        '<div class="form-grid">' +
        champ("Type", sel("sous_type", C.types, e.sous_type || prefill.sous_type || C.types[0])) +
        (pers.length > 1 ? champ("Période", sel("periode", pers.map(function (p) { return [p, PERIODES[p].court]; }), e.periode || per)) : '<input type="hidden" name="periode" value="' + esc(pers[0] || per) + '">') +
        "</div>" +
        champ(C.titre, '<input name="titre" required maxlength="200"' + val2(e.titre || prefill.titre) + ">") +
        champ(C.structure, '<input name="structure" maxlength="200"' + val2(e.structure) + ">") +
        (cat === "stage" ? champ("Ce poste ressemble le plus à", '<select name="poste_id"><option value="">Je ne sais pas</option>' + CARR.familles.map(function (fa) {
          return '<optgroup label="' + esc(fa.nom) + '">' + fa.postes.map(function (x) { return '<option value="' + esc(x[0]) + '"' + ((e.poste_id || prefill.poste_id) === x[0] ? " selected" : "") + ">" + esc(x[1]) + "</option>"; }).join("") + "</optgroup>";
        }).join("") + "</select>") + '<p class="help">Sert à l\'avis Hive : une expérience proche de ton objectif compte davantage.</p>' : "") +
        (cat === "networking" ? champ("Nombre de personnes rencontrées", '<input name="personnes" type="number" min="1" max="1000" inputmode="numeric"' + val2(String(e.personnes || prefill.personnes || 1)) + ">") : "") +
        champ(C.detail, '<textarea name="detail" maxlength="1000">' + esc(e.detail || "") + "</textarea>") + zoneDictee() +
        '<p class="form-error" role="alert" id="element-erreur"></p>' +
        '<div class="pack__actions"><button type="submit" class="btn">Enregistrer</button><button type="button" class="btn btn--ghost" ' + (prefill.depuisAction ? "data-fermer" : 'data-revenir="' + a.id + '"') + ">" + (prefill.depuisAction ? "Annuler" : "Retour") + "</button></div></form>");
      dlg.querySelector('[name="titre"]').focus();
    }

    function ouvrirSignal(zone) {
      if (!session) { toast("Connecte-toi pour envoyer un signalement."); return; }
      ouvrirDlg('<form class="dialog__inner" id="form-signal" data-type="erreur" data-element="' + esc(zone) + '">' + teteDlg(zone, "Signaler une erreur") +
        '<p class="sub">Une info fausse, un conseil qui ne colle pas, un bouton qui ne marche pas : dis-le, l\'équipe Hive corrige.</p>' +
        champ("Qu'est-ce qui ne va pas ? *", '<textarea name="message" required maxlength="2000"></textarea>') + zoneDictee() +
        '<div class="pack__actions"><button type="submit" class="btn">Envoyer</button><button type="button" class="btn btn--ghost" data-fermer>Annuler</button></div></form>');
    }
    function ouvrirRetour(per) {
      if (!session) { toast("Connecte-toi pour faire un retour sur ton parcours."); return; }
      ouvrirDlg('<form class="dialog__inner" id="form-signal" data-type="retour" data-element="' + esc(PERIODES[per].label) + '">' + teteDlg(PERIODES[per].label + " · " + st.cal.periodes[per], "Ta période ne se passe pas comme prévu ?") +
        '<p class="sub">Explique ta difficulté en quelques lignes. Hive lit chaque message et revient vers toi par mail pour voir comment adapter ton programme.</p>' +
        champ("Ta difficulté", '<textarea name="message" maxlength="1800" required placeholder="Par exemple : pas de stage trouvé pour juillet, alternance à la place, dates décalées, autre ville…"></textarea>') + zoneDictee() +
        '<div class="pack__actions"><button type="submit" class="btn">Envoyer mon message</button><button type="button" class="btn btn--ghost" data-fermer>Annuler</button></div></form>');
    }

    dlg.addEventListener("click", async function (e) {
      if (e.target === dlg || e.target.closest("[data-fermer]")) { fermerDlg(); return; }
      var ao = e.target.closest("[data-annee-ouvrir]");
      if (ao) { resumeAnnee(ao.getAttribute("data-annee-ouvrir")); return; }
      var rv = e.target.closest("[data-revenir]");
      if (rv) { resumeAnnee(rv.getAttribute("data-revenir")); return; }
      var aj = e.target.closest("[data-ajout]");
      if (aj) {
        var an = ANNEES_PARCOURS.filter(function (x) { return x.id === aj.getAttribute("data-annee"); })[0];
        formElement(aj.getAttribute("data-ajout"), an.periodes[0]);
        return;
      }
      var md = e.target.closest("[data-modifier]");
      if (md) {
        var el = st.elements.filter(function (x) { return String(x.id) === md.getAttribute("data-modifier"); })[0];
        if (el) formElement(el.categorie, el.periode, el);
        return;
      }
      var rt = e.target.closest("[data-retirer]");
      if (rt) {
        await retirerElement(rt.getAttribute("data-retirer"));
        renderAll();
        resumeAnnee(rt.getAttribute("data-annee"));
        toast("Retiré de ton parcours.");
      }
    });
    dlg.addEventListener("submit", async function (e) {
      e.preventDefault();
      var f = e.target, btn = f.querySelector('[type="submit"]');
      if (!f.checkValidity()) { f.reportValidity(); return; }
      btn.disabled = true;
      if (f.id === "form-signal") {
        var type = f.getAttribute("data-type"), msg = f.message.value.trim();
        var ins = await c.from("signalements").insert({ type: type, page: "parcours", element: f.getAttribute("data-element"), message: msg.slice(0, 2000) });
        btn.disabled = false;
        if (ins.error) { toast("Ça n'a pas marché : " + ins.error.message); return; }
        if (type === "retour") st.retours[f.getAttribute("data-element")] = true;
        fermerDlg();
        renderAnnees();
        toast(type === "retour" ? "Merci, ton message est envoyé : Hive revient vers toi par mail." : "Merci, c'est noté : l'équipe Hive regarde.");
        track(type === "retour" ? "parcours_retour" : "signalement");
        return;
      }
      var cat = f.getAttribute("data-cat"), id = f.getAttribute("data-id") || null;
      var obj = { categorie: cat, periode: f.periode.value, sous_type: f.sous_type.value || null, titre: f.titre.value.trim(), structure: f.structure.value.trim() || null, detail: f.detail.value.trim() || null };
      if (cat === "stage") obj.poste_id = f.poste_id.value || null;
      if (cat === "networking") obj.personnes = Math.max(1, Math.min(1000, Number(f.personnes.value) || 1));
      var ok = await enregistrerElement(obj, id);
      btn.disabled = false;
      if (!ok) return;
      renderAll();
      var ra = f.getAttribute("data-retour-annee");
      if (ra) resumeAnnee(ra); else fermerDlg();
      toast(id ? "Modifié." : "Ajouté à ton parcours.");
      track("parcours_ajout_" + cat);
    });

    /* Interactions de la page */
    $("#annees").addEventListener("click", function (e) {
      var b = e.target.closest("[data-periode]");
      if (b) {
        st.sel = b.getAttribute("data-periode");
        renderAnnees(); renderOptions(); renderDates();
        return;
      }
      var y = e.target.closest("[data-annee]");
      if (y) resumeAnnee(y.getAttribute("data-annee"));
    });
    $("#annees").addEventListener("keydown", function (e) {
      var y = e.target.closest("[data-annee]");
      if (y && e.target === y && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); resumeAnnee(y.getAttribute("data-annee")); }
    });
    $("#options").addEventListener("click", function (e) {
      var b = e.target.closest("[data-choix]");
      if (b) { setChoix(st.sel, Number(b.getAttribute("data-choix"))); renderAnnees(); renderOptions(); renderActions(); return; }
      if (e.target.closest("[data-stage-open]")) { stageOuvert = true; renderStage(); $("#stage").scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
      var y = e.target.closest("[data-annee]");
      if (y) { resumeAnnee(y.getAttribute("data-annee")); return; }
      var r = e.target.closest("[data-retour-periode]");
      if (r) ouvrirRetour(r.getAttribute("data-retour-periode"));
    });
    $("#maintenant").addEventListener("click", async function (e) {
      if (e.target.closest("#voir-objectifs")) { st.toutes = !st.toutes; renderActions(); return; }
      var b = e.target.closest("[data-action-faite]");
      if (!b) return;
      b.checked = false; /* la case se coche pour de bon quand l'action entre dans l'historique */
      var x = st.recos[Number(b.getAttribute("data-action-faite"))];
      if (!x) return;
      if (x.cat === "savoir") {
        var sv = savoirs().filter(function (s) { return s.titre === x.savoir; })[0];
        await enregistrerElement({ categorie: "savoir", titre: x.savoir, statut: "maitrise", periode: null }, sv && sv.id);
        renderAll();
        toast("Bravo : « " + x.savoir + " » est maîtrisé.");
        return;
      }
      if (x.cat === "stage") {
        var po = POSTES[st.poste], o = cible(x.per), pid = Object.keys(POSTES).filter(function (k) { return POSTES[k].libelle === o; })[0];
        formElement("stage", x.per === "CDI" ? "M2" : x.per, null, { titre: o, poste_id: pid || (po && o === po.libelle ? po.id : ""), depuisAction: true });
        return;
      }
      if (x.cat === "networking") { formElement("networking", curPeriode(), null, { personnes: x.nb, depuisAction: true }); return; }
      if (x.cat === "formation") { formElement("formation", curPeriode(), null, { titre: x.prefill, sous_type: x.sous === "Livre" ? "Livre" : "Formation payante", depuisAction: true }); return; }
      if (x.cat === "certificat") formElement("certificat", curPeriode(), null, { titre: x.prefill, sous_type: x.sous, depuisAction: true });
    });
    function curPeriode() { return st.annee === "diplome" ? "M2" : st.annee; }
    /* Savoir-faire (19/12) : la pastille change tout de suite à l'écran ; l'enregistrement suit en arrière-plan (500 ms après le dernier clic) */
    var attenteSavoir = {};
    function basculerSavoir(titre) {
      var e = st.elements.filter(function (x) { return x.categorie === "savoir" && x.titre === titre; })[0];
      var ids = STATUTS_SAVOIR.map(function (s) { return s[0]; }), suivant = ids[(Math.max(0, ids.indexOf(e ? e.statut : "a_travailler")) + 1) % ids.length];
      if (e) e.statut = suivant;
      else { e = { id: "tmp-" + Date.now() + "-" + Math.round(Math.random() * 1e6), categorie: "savoir", titre: titre, statut: suivant, periode: null, created_at: new Date().toISOString() }; st.elements.push(e); }
      renderAll();
      clearTimeout(attenteSavoir[titre]);
      attenteSavoir[titre] = setTimeout(function () { sauverSavoir(titre); }, 500);
    }
    async function sauverSavoir(titre) {
      var e = st.elements.filter(function (x) { return x.categorie === "savoir" && x.titre === titre; })[0];
      if (!e) return;
      if (!session || !c) { store.set("parcours.elements", st.elements); return; }
      if (e._envoi) { e._encore = true; return; }
      var statut = e.statut, r;
      e._envoi = true;
      if (String(e.id).indexOf("tmp-") === 0) {
        r = await c.from("parcours_elements").insert({ categorie: "savoir", titre: titre, statut: statut, periode: null }).select("id").single();
        if (!r.error && r.data) e.id = r.data.id;
      } else {
        r = await c.from("parcours_elements").update({ statut: statut }).eq("id", e.id).eq("user_id", pr.id);
      }
      e._envoi = false;
      if (r.error) { toast("Ça n'a pas marché : " + r.error.message); await chargerHistorique(); renderAll(); return; }
      if (e._encore || e.statut !== statut) { e._encore = false; sauverSavoir(titre); }
    }
    $("#savoirs").addEventListener("click", function (e) {
      var b = e.target.closest("[data-savoir]");
      if (!b) return;
      var sv = savoirs()[Number(b.getAttribute("data-savoir"))];
      if (sv) basculerSavoir(sv.titre);
    });
    $("#preparation").addEventListener("click", async function (e) {
      var b = e.target.closest("[data-pil-savoir],[data-pil-ajout],[data-pil-livre],[data-pil-formation],[data-pil-evenement]");
      if (!b) return;
      if (b.hasAttribute("data-pil-savoir")) {
        var sv = maitrisesPoste()[Number(b.getAttribute("data-pil-savoir"))];
        if (sv) basculerSavoir(sv.titre);
        return;
      }
      var pil = st.pil || {}, a = b.getAttribute("data-pil-ajout");
      if (a) { formElement("networking", curPeriode(), null, { sous_type: a === "rh" ? NET_RH : NET_PRO, depuisAction: true }); return; }
      if (b.hasAttribute("data-pil-livre")) { formElement("formation", curPeriode(), null, { titre: pil.livres[Number(b.getAttribute("data-pil-livre"))], sous_type: "Livre", depuisAction: true }); return; }
      if (b.hasAttribute("data-pil-formation")) { formElement("formation", curPeriode(), null, { titre: pil.formations[Number(b.getAttribute("data-pil-formation"))], sous_type: "Formation payante", depuisAction: true }); return; }
      formElement("networking", curPeriode(), null, { titre: pil.evenements[Number(b.getAttribute("data-pil-evenement"))], sous_type: "Événement", depuisAction: true });
    });

    /* Onglets sur téléphone : Maintenant, Mon plan, Entretiens (sur ordinateur, tout est visible) */
    $("#onglets").addEventListener("click", function (e) {
      var b = e.target.closest("[data-onglet-btn]");
      if (!b) return;
      var k = b.getAttribute("data-onglet-btn");
      $("#parcours-complet").setAttribute("data-onglet", k);
      $$("[data-onglet-btn]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      var top = $("#onglets").getBoundingClientRect().top;
      if (top < 0) $("#onglets").scrollIntoView({ block: "start" });
      track("parcours_onglet_" + k);
    });

    /* Boutons « Signaler une erreur » sur chaque bloc (phase de test) */
    $$("[data-zone]").forEach(function (z) {
      z.insertAdjacentHTML("beforeend", '<button type="button" class="signaler" data-signaler="' + esc(z.getAttribute("data-zone")) + '" title="Signaler une erreur" aria-label="Signaler une erreur : ' + esc(z.getAttribute("data-zone")) + '">' + svg("flag", 15) + "</button>");
    });
    document.addEventListener("click", function (e) {
      var s = e.target.closest("[data-signaler]");
      if (s) ouvrirSignal(s.getAttribute("data-signaler"));
    });

    /* Modifier ma trajectoire : poste visé et année actuelle, avec l'avis Hive en direct */
    var panel = $("#trajectoire"), openBtn = $("[data-traj-open]");
    $("#choix-metier").innerHTML = CARR.familles.map(function (fa) {
      return '<optgroup label="' + esc(fa.nom) + '">' + fa.postes.map(function (x) {
        return '<option value="' + esc(x[0]) + '">' + esc(x[1]) + "</option>";
      }).join("") + "</optgroup>";
    }).join("");
    $("#choix-annee").innerHTML = ANNEE_ACTUELLE.map(function (x) { return '<option value="' + x[0] + '">' + esc(x[1]) + "</option>"; }).join("");
    /* L'avis Hive n'est montré qu'une fois (bandeau) : le panneau n'affiche l'avis recalculé que si le poste ou l'année change */
    function majJaugeChoix() {
      var po = $("#choix-metier").value, an = $("#choix-annee").value;
      $("#jauge-choix").innerHTML = po === st.poste && an === st.annee ? "" :
        jaugeHtml(avisObjectif(POSTES[po], groupe, an, st.elements, savoirs()), true);
    }
    function ouvrirPanel() {
      $("#choix-metier").value = st.poste;
      $("#choix-annee").value = st.annee;
      majJaugeChoix();
      panel.hidden = false;
      openBtn.setAttribute("aria-expanded", "true");
      if (panel.scrollIntoView) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    function closePanel() { panel.hidden = true; openBtn.setAttribute("aria-expanded", "false"); }
    openBtn.addEventListener("click", function () { if (!panel.hidden) closePanel(); else { ouvrirPanel(); $("#choix-metier").focus(); } });
    panel.addEventListener("change", function (e) { if (e.target.id === "choix-metier" || e.target.id === "choix-annee") majJaugeChoix(); });
    panel.addEventListener("click", async function (e) {
      if (e.target.closest("[data-traj-close]")) closePanel();
      if (!e.target.closest("[data-recalc]")) return;
      var avant = st.poste, avantA = st.annee;
      st.poste = $("#choix-metier").value;
      st.annee = $("#choix-annee").value;
      store.set("parcours.poste", st.poste);
      store.set("parcours.annee", st.annee);
      if (session && c) {
        var maj = { annee_actuelle: st.annee, metier_vise: POSTES[st.poste].libelle };
        var u = await c.from("profils").update(maj).eq("id", pr.id);
        if (!u.error) { Object.assign(pr, maj); store.set("parcours.depuis", maj.metier_vise); }
      }
      inconnu = null;
      st.sel = null;
      closePanel();
      renderAll();
      track(M().theorique ? "parcours_theorique" : "parcours_ma");
      toast(avant !== st.poste ? "Parcours recalculé " + pourTrack(M()) + ". Ce que tu as déjà fait est conservé." : (avantA !== st.annee ? "Programme adapté à ton année : " + ANNEE_COURT[st.annee] + "." : "Parcours mis à jour."));
    });

    /* Profil LinkedIn lu par Hive (19/12, fonction lire-linkedin) : l'élève ajoute ses expériences et certifications en un clic */
    function typeContrat(t, poste) {
      var x = ((t || "") + " " + (poste || "")).toLowerCase();
      if (/intern|stage|stagiaire|trainee/.test(x)) return "Stage";
      if (/apprenti|alternan/.test(x)) return "Alternance";
      if (/part-time|temps partiel|job|étudiant|student/.test(x)) return "Job étudiant";
      if (/contract|cdd|seasonal|saisonnier|temporary/.test(x)) return "CDD";
      return "Autre contrat";
    }
    function typeCertif(n) {
      var x = String(n || "").toLowerCase();
      if (/toeic|toefl|ielts|cambridge|linguaskill/.test(x)) return "Anglais (TOEIC, TOEFL, IELTS…)";
      if (/voltaire|projet voltaire/.test(x)) return "Français (Voltaire…)";
      if (/\bamf\b|cfa|frm|caia|bloomberg|bmc/.test(x)) return "Finance (AMF, CFA…)";
      return "Autre";
    }
    /* Placement des éléments LinkedIn (19/12, revu après le retour de Loïc) : on part de la fin du programme de l'élève (fin du M2),
       lue sur LinkedIn (formation de son école) ou déduite de son année ; puis fenêtres par mois. Fin d'études jusqu'à 8 mois après le M2 ;
       au-delà : « Premier emploi et après » (CDI : emploi, création, 2e master). L'élève peut changer la période avant d'ajouter. */
    function moisDe(t) { var m = String(t || "").match(/^(\d{4})(?:-(\d{2}))?/); return m ? Number(m[1]) * 12 + (m[2] ? Number(m[2]) - 1 : 5) : null; }
    function formationEcole(d) {
      var ec = norm(ecoleDe(ctx && ctx.campus)).split(/\s+/).filter(function (w) { return w.length > 3; })[0];
      var fs = (d.formations || []).filter(function (f) { return f.fin || f.debut; });
      var f = ec ? fs.filter(function (x) { return norm(x.ecole || "").indexOf(ec) !== -1; })[0] : null;
      if (!f && pr.annee_actuelle === "diplome") f = fs.filter(function (x) { return /master|msc|m2|grande|pge|programme/i.test((x.diplome || "") + " " + (x.ecole || "")) && moisDe(x.fin) != null && moisDe(x.fin) <= moisDe(aujourdhui()); })
        .sort(function (a, b) { return moisDe(a.fin) - moisDe(b.fin); })[0];
      return f || null;
    }
    function finProgramme(d) {
      var f = formationEcole(d);
      if (f && moisDe(f.fin) != null) return moisDe(f.fin);
      var cal = calendrier(pr.annee_actuelle || "M1"), m2 = cal.debuts.M2;
      return m2 ? m2.getFullYear() * 12 + 5 : null;
    }
    function placer(t, e) {
      var n = moisDe(t);
      if (n == null || e == null) return "M2";
      if (n > e + 8) return "APRES";
      if (n >= e - 9) return "M2";
      if (n >= e - 29) return n < e - 21 ? "C1" : "C2";
      if (n >= e - 33) return "M1";
      return n >= e - 45 ? "L3" : "avant";
    }
    function sigle(t) { return String(t || "").split(/[\s-]+/).map(function (w) { return /^[A-Z0-9]{2,}$/.test(w) ? w : (w[0] || ""); }).join("").toUpperCase(); }
    function memeStructure(a, b) {
      a = String(a || ""); b = String(b || "");
      if (!a || !b) return false;
      var na = norm(a).replace(/[^a-z0-9]/g, ""), nb = norm(b).replace(/[^a-z0-9]/g, "");
      return na === nb || na.indexOf(nb) !== -1 || nb.indexOf(na) !== -1 || sigle(a) === nb.toUpperCase() || sigle(b) === na.toUpperCase();
    }
    function propositionsLinkedin() {
      var d = pr && pr.linkedin_data;
      if (!d) return [];
      var e = finProgramme(d), fe = formationEcole(d);
      var exp = (d.experiences || []).filter(function (x) { return x.poste && x.debut; }).map(function (x) {
        return { categorie: "stage", periode: placer(x.debut, e), sous_type: typeContrat(x.type, x.poste), titre: x.poste.slice(0, 200), structure: x.entreprise, poste_id: devinerPoste(x.poste, x.entreprise),
          detail: ["Depuis LinkedIn", x.duree, x.lieu].filter(Boolean).join(" · ") };
      });
      var form = (d.formations || []).filter(function (x) { return (x.ecole || x.diplome) && x !== fe && (x.fin || x.debut); }).map(function (x) {
        return { categorie: "formation", periode: placer(x.fin || x.debut, e), sous_type: "Diplôme ou programme", titre: (x.diplome || x.ecole).slice(0, 200), structure: x.diplome ? x.ecole : null,
          detail: ["Depuis LinkedIn", x.domaine, [x.debut, x.fin].filter(Boolean).join(" → ")].filter(Boolean).join(" · ") };
      });
      var cer = (d.certifications || []).filter(function (x) { return x.nom; }).map(function (x) {
        return { categorie: "certificat", periode: x.date ? placer(x.date, e) : (["L3", "M1", "C1", "C2", "M2"].indexOf(pr.annee_actuelle) !== -1 ? pr.annee_actuelle : "M2"), sous_type: typeCertif(x.nom), titre: x.nom.slice(0, 200), structure: x.emetteur, detail: "Depuis LinkedIn" };
      });
      /* Déjà dans le parcours : même catégorie, même structure (sigle compris : « Crédit Agricole CIB » = « CACIB ») et même période, ou même intitulé */
      return exp.concat(form, cer).filter(function (x) {
        return !(st.elements || []).some(function (y) {
          return y.categorie === x.categorie && ((y.periode === x.periode && memeStructure(y.structure, x.structure)) || norm(y.titre || "") === norm(x.titre) && memeStructure(y.structure, x.structure));
        });
      });
    }
    function renderLinkedin() {
      if (!session || !c || !pr) return;
      var el = $("#linkedin-import");
      if (!el) { $("#plan").insertAdjacentHTML("beforebegin", '<section class="glass card linkedin-import" id="linkedin-import" data-tab="plan" aria-live="polite" hidden></section>'); el = $("#linkedin-import"); }
      var props = propositionsLinkedin();
      if (pr.linkedin_etat === "en cours") { el.hidden = false; el.innerHTML = '<p class="muted">Hive lit ton profil LinkedIn pour pré-remplir ton parcours… Reviens dans une minute.</p>'; return; }
      if (!pr.linkedin_data || pr.linkedin_vu_le || !props.length) { el.hidden = true; el.innerHTML = ""; return; }
      el.hidden = false;
      el.innerHTML = '<div class="section-head"><h2>Trouvé sur ton LinkedIn</h2><span class="muted">' + props.length + " élément(s)</span></div>" +
        "<p>Coche ce que tu veux ajouter. Hive propose une période d'après tes dates : corrige-la si besoin, puis ajoute. Ton avis en tient compte aussitôt.</p>" +
        '<ul class="linkedin-liste">' + props.map(function (x, i) {
          return '<li><label class="check-line"><input type="checkbox" data-li="' + i + '" checked><span><strong>' + esc(x.titre) + "</strong>" + (x.structure ? " · " + esc(x.structure) : "") +
            ' <span class="muted">· ' + esc(x.sous_type) + (x.poste_id && POSTES[x.poste_id] ? " · ≈ " + esc(POSTES[x.poste_id].libelle) : "") + '</span></span></label><select data-li-per="' + i + '" aria-label="Période">' +
            [["avant", "Avant la L3"], ["L3", "L3"], ["M1", "M1"], ["C1", "Césure P1"], ["C2", "Césure P2"], ["M2", "M2 et fin d'études"], ["APRES", "Après le M2"], ["CDI", "Premier emploi (poste visé décroché)"]].map(function (o) {
              return '<option value="' + o[0] + '"' + (o[0] === x.periode ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></li>";
        }).join("") + "</ul>" +
        '<div class="pack__actions"><button type="button" class="btn btn--sm" data-li-ajouter>Ajouter à mon parcours</button><button type="button" class="btn btn--ghost btn--sm" data-li-non>Pas maintenant</button></div>';
      el.onclick = async function (e) {
        var aj = e.target.closest("[data-li-ajouter]"), non = e.target.closest("[data-li-non]");
        if (!aj && !non) return;
        e.target.disabled = true;
        var n = 0;
        if (aj) for (var i = 0; i < props.length; i++) {
          var cb = el.querySelector('[data-li="' + i + '"]');
          var sp = el.querySelector('[data-li-per="' + i + '"]');
          if (cb && cb.checked && await enregistrerElement(Object.assign({}, props[i], { periode: sp ? sp.value : props[i].periode }))) n++;
        }
        var vu = new Date().toISOString();
        await c.from("profils").update({ linkedin_vu_le: vu }).eq("id", pr.id);
        pr.linkedin_vu_le = vu;
        renderLinkedin(); renderAll(); renderStage();
        if (aj) { toast(n + " élément(s) ajouté(s) à ton parcours."); track("linkedin_import"); }
      };
    }

    /* Stage signé : point définitif qui déclenche la recherche de logement près du stage */
    var box = $("#stage"), stageOuvert = false;
    function stageInfo() {
      if (session) return pr.stage_debut && pr.stage_lieu ? { lieu: pr.stage_lieu, lat: pr.stage_lat, lon: pr.stage_lon, entreprise: pr.stage_entreprise, debut: pr.stage_debut } : null;
      var s0 = store.get("stage", null);
      return s0 && s0.debut ? { lieu: s0.lieu || s0.ville, lat: s0.lat, lon: s0.lon, entreprise: s0.entreprise, debut: s0.debut } : null;
    }
    function renderStage() {
      var s = stageInfo();
      box.hidden = false;
      if (s && !stageOuvert) {
        var date = new Date(s.debut + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
        var actif = session && pr.zone_type === "stage";
        box.innerHTML = "<h2>Stage signé</h2><p>" + esc([s.entreprise, s.lieu].filter(Boolean).join(" · ")) + ", à partir du " + esc(date) + ".</p>" +
          (actif
            ? '<p class="stage-recherche">' + ico("check") + "<span>Recherche de logement active : " + (pr.zone_rayon_km || RAYON_DEFAUT) + " km autour de ton stage. Hive te prévient dès qu'un logement correspond.</span></p>" +
              '<a class="btn btn--light" href="index.html">Voir les logements</a>'
            : "<p>Hive peut chercher ton logement près de ce stage, aux bonnes dates. Tu pourras changer l'endroit et la distance à tout moment.</p>" +
              '<label class="field">Distance maximale autour du stage' + sel("rayon_stage", RAYONS.map(function (k) { return [String(k), k + " km"]; }), String(RAYON_DEFAUT)) + "</label>" +
              '<button type="button" class="btn btn--light" data-stage-recherche>Lancer ma recherche de logement</button>') +
          '<button type="button" class="link-btn" data-stage-modifier>Modifier mon stage</button>';
        return;
      }
      if (!stageOuvert) { box.innerHTML = ""; box.hidden = true; return; }
      var e0 = s || {};
      box.innerHTML = "<h2>Ton stage signé</h2>" +
        '<form id="stage-form" novalidate>' +
        champAdresseLibre("stage_lieu", "Lieu du stage (adresse ou ville) *", e0.lieu || "", "Ex. Tour First, La Défense", true) +
        '<label class="field">Entreprise<input name="entreprise" maxlength="200"' + (e0.entreprise ? ' value="' + esc(e0.entreprise) + '"' : "") + "></label>" +
        '<label class="field">Intitulé du poste<input name="poste" maxlength="200" placeholder="Ex. Analyste M&amp;A"></label>' +
        '<label class="field">Date de début *<input name="debut" type="date" required' + futur() + (e0.debut ? ' value="' + esc(e0.debut) + '"' : "") + "></label>" +
        '<label class="check-line"><input name="signe" type="checkbox" required><span>Mon stage est signé : convention ou promesse d\'embauche reçue.</span></label>' +
        '<p class="form-error" role="alert" id="stage-erreur"></p>' +
        '<button type="submit" class="btn btn--light">Enregistrer mon stage</button>' +
        '<button type="button" class="link-btn" data-stage-annuler>Annuler</button></form>';
      var inp = box.querySelector('[name="stage_lieu"]');
      if (e0.lat != null) { inp.dataset.lat = e0.lat; inp.dataset.lon = e0.lon; }
      brancherAdresseLibre(inp, null);
      inp.focus();
    }
    /* Période du parcours la plus proche de la date de début du stage */
    function periodeDuStage(debut) {
      var d = new Date(debut + "T12:00:00"), best = null, ecart = 1e12;
      PERIODES_STAGE.forEach(function (k) {
        var x = Math.abs(st.cal.debuts[k] - d);
        if (x < ecart) { ecart = x; best = k; }
      });
      return best;
    }
    box.addEventListener("click", async function (e) {
      if (e.target.closest("[data-stage-open]") || e.target.closest("[data-stage-modifier]")) { stageOuvert = true; renderStage(); return; }
      if (e.target.closest("[data-stage-annuler]")) { stageOuvert = false; renderStage(); return; }
      var lr = e.target.closest("[data-stage-recherche]");
      if (lr) {
        var s = stageInfo(), rayon = Number(box.querySelector('[name="rayon_stage"]').value) || RAYON_DEFAUT;
        if (!session) { toast("Connecte-toi pour lancer ta recherche de logement."); return; }
        var maj = { zone_type: "stage", zone_rayon_km: rayon, statut_recherche: "je recherche" };
        if (s && s.debut && (!pr.date_entree || pr.date_entree !== s.debut)) maj.date_entree = s.debut;
        if (pr.motif === "parcours") maj.motif = "les deux";
        lr.disabled = true;
        var u = await c.from("profils").update(maj).eq("id", pr.id);
        lr.disabled = false;
        if (u.error) { toast("Ça n'a pas marché : " + u.error.message); return; }
        Object.assign(pr, maj);
        renderStage();
        toast("Recherche lancée : Hive cherche ton logement près de ton stage.");
        track("recherche_stage");
      }
    });
    box.addEventListener("submit", async function (e) {
      e.preventDefault();
      var f = e.target, inp = f.stage_lieu;
      if (!f.checkValidity()) { f.reportValidity(); return; }
      if (!inp.dataset.lat) { $("#stage-erreur").textContent = "Choisis l'adresse ou la ville du stage dans la liste proposée."; return; }
      var info = { stage_lieu: inp.value.trim(), stage_lat: Number(inp.dataset.lat), stage_lon: Number(inp.dataset.lon), stage_entreprise: f.entreprise.value.trim() || null, stage_debut: f.debut.value };
      /* Stage signé (15/12) : un élève qui cherche un logement le cherche aussitôt autour du stage, à partir du début du stage */
      if (session && pr.motif && pr.motif !== "parcours") { info.zone_type = "stage"; info.date_entree = info.stage_debut; }
      var btn = f.querySelector('[type="submit"]');
      btn.disabled = true;
      if (session && c) {
        var u = await c.from("profils").update(info).eq("id", pr.id);
        if (u.error) { btn.disabled = false; $("#stage-erreur").textContent = "Ça n'a pas marché : " + u.error.message; return; }
        Object.assign(pr, info);
      } else {
        store.set("stage", { lieu: info.stage_lieu, lat: info.stage_lat, lon: info.stage_lon, entreprise: info.stage_entreprise, debut: info.stage_debut });
      }
      /* Le stage signé entre dans l'historique, sur la période la plus proche */
      var per = periodeDuStage(info.stage_debut);
      if (per && !stagesDe(per).length) {
        var po = Object.keys(POSTES).filter(function (k) { return POSTES[k].libelle === cible(per); })[0];
        await enregistrerElement({ categorie: "stage", periode: per, sous_type: "Stage", titre: f.poste.value.trim() || "Stage signé", structure: info.stage_entreprise,
          poste_id: po || null, detail: "Signé · début le " + new Date(info.stage_debut + "T12:00:00").toLocaleDateString("fr-FR") + " · " + info.stage_lieu });
      }
      stageOuvert = false;
      renderAll(); renderStage();
      toast(info.zone_type === "stage" ? "Stage enregistré. Bravo ! Hive cherche maintenant ton logement près de ton stage." : "Stage enregistré. Bravo !");
      track("stage_signe");
    });

    /* Rappel par mail chaque lundi : ce qu'il reste à faire, d'après la dernière visite */
    var minuteurAFaire = null;
    function sauverAFaire() {
      if (!session || !c) return;
      var liste = (st.recos || []).slice(0, 10).map(function (x) { return { titre: x.titre, detail: x.detail, quand: x.quand }; });
      if (JSON.stringify(liste) === JSON.stringify(pr.parcours_a_faire || null)) return;
      clearTimeout(minuteurAFaire);
      minuteurAFaire = setTimeout(async function () {
        var u = await c.from("profils").update({ parcours_a_faire: liste, parcours_a_faire_le: new Date().toISOString() }).eq("id", pr.id);
        if (!u.error) pr.parcours_a_faire = liste;
      }, 1200);
    }
    if (session) {
      $(".semaine__pied").insertAdjacentHTML("beforeend", '<label class="rappel-toggle"><input type="checkbox" data-rappel' + (pr.rappel_hebdo ? " checked" : "") + "><span>Rappel par mail chaque lundi : ce qu'il me reste à faire ce semestre</span></label>");
      $("[data-rappel]").addEventListener("change", async function (e) {
        var on = e.target.checked;
        var u = await c.from("profils").update({ rappel_hebdo: on }).eq("id", pr.id);
        if (u.error) { e.target.checked = !on; toast("Ça n'a pas marché : " + u.error.message); return; }
        pr.rappel_hebdo = on;
        sauverAFaire();
        toast(on ? "Rappel activé : chaque lundi matin, un mail avec ce qu'il te reste à faire." : "Rappel désactivé.");
        track(on ? "rappel_on" : "rappel_off");
      });
    }

    function renderApercu() {
      var po = POSTES[st.poste], t = M(), sav = savoirs()[0];
      var r = t.theorique ? (po.famille.ressources || {}) : (POSTES["ma-mid"].famille.ressources || {});
      if (!ecoleVue) {
        $("#apercu-jauge").innerHTML = '<p class="help apercu__invite">Choisis ton école : Hive calcule tes chances d\'accéder à ce poste depuis ton école.</p>';
        $("#apercu-statut").textContent = "";
      } else {
      $("#apercu-jauge").innerHTML = jaugeHtml(avis(), false);
      $("#apercu-statut").textContent = (statutPoste(po) === "relu" ? STATUTS_POSTE.relu[0] + " · " : "") + accesTxt(momentPour(po, groupe), groupe) +
        (ecoleVue === "autre" ? " (école hors classement : calcul prudent)" : "") + ".";
      }
      $("#apercu-etape").innerHTML = sav ? '<div class="eyebrow">Ta première étape</div>' +
        '<article class="action-carte"><span class="action-carte__num">1</span><div class="action-carte__texte"><strong>Maîtriser : ' + esc(sav.titre) + "</strong>" +
        '<span class="muted">Au plus tôt : ça sert à chaque entretien, inutile de l\'étaler sur plusieurs années.' + (r.livre ? " Pour t'y mettre : " + aLivre(r.livre) + " <small>(lien partenaire Amazon)</small>." : "") + "</span></div>" +
        '<span class="action-carte__quand">Ce mois-ci</span></article>' : "";
    }
    function installerApercu() {
      var a = $("#apercu");
      function opt(e, lib) { return '<option value="' + esc(e) + '"' + (e === ecoleVue ? " selected" : "") + ">" + esc(lib || e) + "</option>"; }
      /* Règle du 04/12 : une liste simple, sans libellé Top 3, Top 5… : les 20 écoles dans l'ordre du classement, puis les universités,
         puis « Autre école ». Le groupe reste calculé en coulisse (groupeDeEcole) pour l'avis Hive. */
      var ecoles = ecolesClassees().map(function (e) { return opt(e); }).join("") +
        (CARR.universites || []).map(function (e) { return opt(e); }).join("") + opt("autre", "Autre école");
      var postes = CARR.familles.map(function (fa) {
        return '<optgroup label="' + esc(fa.nom) + '">' + fa.postes.map(function (x) {
          return '<option value="' + esc(x[0]) + '"' + (x[0] === st.poste ? " selected" : "") + ">" + esc(x[1]) + "</option>";
        }).join("") + "</optgroup>";
      }).join("");
      a.innerHTML = '<div class="eyebrow">Aperçu gratuit</div><h2 id="apercu-titre">Où peux-tu aller depuis ton école ?</h2>' +
        '<p class="sub">Choisis ton école, le poste que tu vises à la sortie et ton année : Hive te donne tes chances et ta première étape.</p>' +
        '<div class="form-grid apercu__choix">' +
        '<label class="field-l">Ton école<select id="apercu-ecole"><option value=""' + (ecoleVue ? "" : " selected") + ">Choisis ton école</option>" + ecoles + "</select></label>" +
        '<label class="field-l">Poste visé à la sortie de l\'école<select id="apercu-poste">' + postes + "</select></label>" +
        '<label class="field-l">Où en es-tu aujourd\'hui ?<select id="apercu-annee">' + ANNEE_ACTUELLE.map(function (x) {
          return '<option value="' + x[0] + '"' + (x[0] === st.annee ? " selected" : "") + ">" + esc(x[1]) + "</option>";
        }).join("") + "</select></label></div>" +
        '<div id="apercu-jauge" aria-live="polite"></div><p class="help" id="apercu-statut"></p><div id="apercu-etape" class="apercu__etape"></div>';
      a.hidden = false;
      a.addEventListener("change", function () {
        ecoleVue = $("#apercu-ecole").value || null;
        groupe = ecoleVue ? groupeDeEcole(ecoleVue) : (CARR.groupeDefaut || "top20");
        st.poste = $("#apercu-poste").value;
        st.annee = $("#apercu-annee").value;
        store.set("parcours.ecole", ecoleVue);
        store.set("parcours.poste", st.poste);
        store.set("parcours.annee", st.annee);
        store.set("parcours.apercu", { poste: st.poste, annee: st.annee, ecole: ecoleVue });
        renderAll(); renderApercu();
        track("parcours_apercu");
      });
      /* Le parcours complet reste visible en fond, flouté et inactif */
      var complet = $("#parcours-complet"), zone = document.createElement("div");
      zone.className = "flou-zone";
      complet.parentNode.insertBefore(zone, complet);
      zone.appendChild(complet);
      complet.setAttribute("inert", "");
      complet.setAttribute("aria-hidden", "true");
      complet.removeAttribute("data-onglet");
      $("#onglets").hidden = true;
      zone.insertAdjacentHTML("beforeend", '<section class="glass card flou-cta" aria-labelledby="flou-titre">' +
        '<div class="eyebrow">Ton parcours complet</div><h2 id="flou-titre">La suite est réservée aux étudiants inscrits gratuitement</h2>' +
        '<ul class="flou-cta__liste">' + [
          "Cette semaine : les actions qui comptent, recalculées au fil de ton année",
          "Tes stages année par année, avec trois options : ambitieuse, cible, sécurité",
          "Les savoir-faire, formations et certificats utiles pour ce poste",
          "Ton historique, les dates clés et un rappel par mail chaque lundi"
        ].map(function (x) { return "<li>" + ico("check") + "<span>" + esc(x) + "</span></li>"; }).join("") + "</ul>" +
        '<div class="pack__actions"><a class="btn" href="compte.html" data-cta-apercu>Créer mon compte gratuit</a><a class="btn btn--ghost" href="compte.html#connexion">J\'ai déjà un compte</a></div>' +
        '<p class="flou-gratuit">' + ico("check") + PHRASE_GRATUIT + ' Tes choix sont repris à l\'inscription.</p></section>');
      var bt = $("[data-traj-open]");
      if (bt) bt.hidden = true;
      var sub = $(".page-head .sub");
      if (sub) sub.textContent = "Ton école, ton objectif, tes chances : un aperçu avant ton parcours complet";
    }

    function installerLimite() {
      var complet = $("#parcours-complet"), zone = document.createElement("div");
      /* Les bases (3 actions, savoir-faire communs) restent actives, au-dessus du parcours flouté */
      complet.parentNode.insertBefore($("#maintenant"), complet);
      var sav = $("#savoirs");
      sav.classList.add("savoirs--socle");
      complet.parentNode.insertBefore(sav, complet);
      $("#actions-titre").textContent = "Les bases à prendre dès maintenant";
      zone.className = "flou-zone";
      complet.parentNode.insertBefore(zone, complet);
      zone.appendChild(complet);
      complet.setAttribute("inert", "");
      complet.setAttribute("aria-hidden", "true");
      complet.removeAttribute("data-onglet");
      $("#onglets").hidden = true;
      zone.insertAdjacentHTML("beforeend", '<section class="glass card flou-cta" aria-labelledby="flou-titre">' +
        '<div class="eyebrow">Ton parcours sur mesure</div><h2 id="flou-titre">Il s\'ouvre dès que ton compte est validé</h2>' +
        '<ul class="flou-cta__liste">' + [
          "Tes stages année par année, avec trois options : ambitieuse, cible, sécurité",
          "Ton avis Hive, l'échelle d'accès et les dates clés de ton métier",
          "Les formations et certificats utiles pour ce poste",
          "Ton historique, mis à jour au fil de ton année"
        ].map(function (x) { return "<li>" + ico("check") + "<span>" + esc(x) + "</span></li>"; }).join("") + "</ul>" +
        '<p class="flou-gratuit">' + ico("check") + "Tu reçois un mail dès que ton compte est validé.</p></section>");
      var bt = $("[data-traj-open]");
      if (bt) bt.hidden = true;
      var sub = $(".page-head .sub");
      if (sub) sub.textContent = "Les bases utiles dans tous les métiers, en attendant ton parcours sur mesure";
    }

    await chargerHistorique();
    if (apercu) installerApercu();
    if (limite) installerLimite();
    renderAll(); renderStage(); renderLinkedin();
    if (apercu) renderApercu();
    if (session && !limite && !pr.annee_actuelle) {
      $("#traj-aide").textContent = "Dis-nous où tu en es : ton programme s'adapte à ton année, même si tu découvres Hive en M2.";
      ouvrirPanel();
    }
  }

  /* Fiches « Événements » (sujet 8 du 04/12) : tirées de piliers.js (postes et familles qui citent l'événement = « pour qui »),
     complétées par les règles de data.js (lieu, prix, format). « Exemple » sauf si la règle est confirmée (vraie date vérifiée). */
  function evenementsCatalogue() {
    if (!PIL || !PIL.postes) return [];
    var E = D.evenements || { defaut: {}, regles: [] }, par = {}, ordre = [];
    function ajoute(t, cle, id) {
      if (!t || /\?\s*$/.test(t)) return;
      if (!par[t]) { par[t] = { postes: [], familles: [] }; ordre.push(t); }
      if (par[t][cle].indexOf(id) === -1) par[t][cle].push(id);
    }
    Object.keys(PIL.familles || {}).forEach(function (f) { (PIL.familles[f].evenements || []).forEach(function (t) { ajoute(t, "familles", f); }); });
    Object.keys(PIL.postes).forEach(function (id) { (PIL.postes[id].evenements || []).forEach(function (t) { ajoute(t, "postes", id); }); });
    function nomFamille(id) { var fa = CARR.familles.filter(function (x) { return x.id === id; })[0]; return fa ? fa.nom : id; }
    return ordre.map(function (t) {
      var x = par[t], info = Object.assign({}, E.defaut), tl = t.toLowerCase();
      var r = (E.regles || []).filter(function (k) { return tl.indexOf(k[0]) !== -1; })[0];
      if (r) Object.assign(info, r[1]);
      /* Pour qui : les familles entières, puis les postes cités hors de ces familles */
      var qui = x.familles.map(nomFamille).concat(x.postes.filter(function (p) {
        return POSTES[p] && x.familles.indexOf(POSTES[p].famille.id) === -1;
      }).map(function (p) { return POSTES[p].libelle; }));
      var pourQui = qui.slice(0, 2).join(", ") + (qui.length > 2 ? " et " + (qui.length - 2) + " autre" + (qui.length > 3 ? "s" : "") : "");
      var gratuit = info.prix === "Gratuit";
      return { id: "evt-" + norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), exemple: !info.confirme, evt: x, type: "Événements", format: info.format || "",
        gratuit: gratuit, max100: gratuit, rencontres: true, icone: "users", genre: "Événement" + (info.format ? " · " + info.format.toLowerCase() : ""),
        titre: t.replace(/ton école/g, "{ecole}"), meta: [info.quand, info.lieu, info.prix].join(" · "), pourQui: pourQui, site: lienSite(t),
        tags: [["Rencontres", true, "users"]] };
    });
  }

  /* ---------- Explorer ---------- */
  function pageExplorer(ctx) {
    var typeUrl = new URLSearchParams(window.location.search).get("type");
    var state = { type: typeUrl || "Tout", prix: "Tout", format: "Tout", rencontres: false, q: "" };
    if (typeUrl) $$('[data-group="type"]').forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-value") === typeUrl)); });
    var pr = ctx && ctx.m && ctx.m.session && ctx.m.profil, c = sb();
    var plan = (pr && pr.explorer_plan) || store.get("plan", []);
    if (pr && c && !pr.explorer_plan && plan.length) c.from("profils").update({ explorer_plan: plan }).eq("id", pr.id).then(function (r) { if (!r.error) pr.explorer_plan = plan; });

    /* Le poste visé du profil quand l'élève est connecté (même s'il n'a pas encore ouvert Mon parcours sur cet appareil) */
    var po = POSTES[pr ? posteCourant(pr) : metierCourant()] || POSTES["ma-mid"];
    var tr = trackPour(po.id, groupeEcole(CTX && (CTX.campus || CTX.campusVu)));
    var metier = tr.theorique ? (po.id === "trading" || po.id === "structuration" ? "trading" : po.id) : "ma";
    $("#eyebrow-metier").textContent = "Mon orientation · " + (tr.theorique ? po.libelle : "M&A");
    /* Postes sans track complète : les 3 ressources de référence de la base théorique */
    var catalogue = D.catalogue.concat(evenementsCatalogue()).map(function (x) { return Object.assign({}, x, { titre: perso(x.titre), meta: perso(x.meta) }); });
    if (tr.theorique) {
      var rs = po.famille.ressources || {};
      [["livre", "Livre de référence", "book"], ["fr", "Formation française", "check"], ["intl", "Formation ou certification internationale", "check"]].forEach(function (x) {
        if (rs[x[0]]) catalogue.unshift({ id: "theo-" + po.famille.id + "-" + x[0], metier: metier, type: x[0] === "livre" ? "Livres" : (x[0] === "intl" ? "Certifications" : "Formations"), format: "", gratuit: false, max100: x[0] === "livre", rencontres: false,
          lien: x[0] === "livre" ? lienAmazon(rs.livre) : null, partenaire: x[0] === "livre" ? "Amazon" : null, icone: x[2], genre: x[1], titre: rs[x[0]], meta: "Recommandé pour " + po.famille.nom.toLowerCase(), tags: [["Sélection Hive", true]] });
      });
    }
    function pourMoi(c) {
      if (c.evt) return c.evt.familles.indexOf(po.famille.id) !== -1 || c.evt.postes.indexOf(po.id) !== -1;
      if (c.metier === "tous" || (c.metier && c.metier === metier)) return true;
      return (c.themes || []).some(function (t) {
        var th = (D.themesCatalogue || {})[t] || {};
        return (th.familles || []).indexOf(po.famille.id) !== -1 || (th.postes || []).indexOf(po.id) !== -1;
      });
    }
    function ok(c) {
      if (!pourMoi(c)) return false;
      if (state.type !== "Tout" && c.type !== state.type) return false;
      if (state.prix === "Gratuit" && !c.gratuit) return false;
      if (state.prix === "Jusqu'à 100 €" && !c.max100) return false;
      if (state.format !== "Tout" && c.format !== state.format) return false;
      if (state.rencontres && !c.rencontres) return false;
      if (state.q && norm(c.titre + " " + c.genre + " " + c.meta).indexOf(norm(state.q)) === -1) return false;
      return true;
    }

    function render() {
      var list = catalogue.filter(ok);
      if (!$("#catalogue-note")) $("#nb").insertAdjacentHTML("afterend", '<p class="help" id="catalogue-note">Catalogue en construction : les fiches marquées « Exemple » montrent comment Explorer fonctionnera, elles ne sont pas encore de vraies offres. Les livres renvoient vers Amazon : en tant que Partenaire Amazon, Hive réalise un bénéfice sur les achats remplissant les conditions requises, sans surcoût pour toi.</p>');
      $("#nb").textContent = list.length + (list.length > 1 ? " résultats" : " résultat") + (tr.theorique ? " pour " + tr.nom : " pour ton objectif en M&A");
      $("#resultats").innerHTML = list.length ? list.map(function (c) {
        var on = plan.indexOf(c.id) !== -1;
        return '<article class="result glass"><div class="result__head"><span class="tile">' + svg(c.icone, 20) + "</span>" +
          '<div><span class="eyebrow">' + esc(c.genre) + '</span><span class="result__title">' + esc(c.titre) + '</span><span class="muted">' + esc(c.meta) + "</span>" + (c.pourQui ? '<span class="muted result__pour">Pour : ' + esc(c.pourQui) + "</span>" : "") + "</div></div>" +
          tags((c.exemple ? [["Exemple", false]] : []).concat(c.tags || [])) +
          '<div class="result__actions">' +
          (c.lien ? '<a class="btn btn--sm" href="' + esc(c.lien) + '" target="_blank" rel="sponsored nofollow noopener" data-lien-partenaire="' + esc(c.id) + '" data-clic="livre" data-clic-libelle="' + esc(c.titre) + '">Voir sur ' + esc(c.partenaire || "le site") + ico("arrow") + "</a>" : "") +
          (!c.lien && (c.site || lienSite(c.titre)) ? '<a class="btn btn--sm btn--ghost" href="' + esc(c.site || lienSite(c.titre)) + '" target="_blank" rel="noopener" data-clic="' + (c.type === "Événements" ? "evenement" : "formation") + '" data-clic-libelle="' + esc(c.titre) + '">Voir le site' + ico("arrow") + "</a>" : "") +
          '<button type="button" class="pill-btn" data-plan="' + c.id + '" aria-pressed="' + on + '">' + (on ? ico("check") + "Dans mon plan" : ico("plus") + "Ajouter à mon plan") + "</button></div>" +
          (c.lien ? '<p class="result__partenaire">Lien partenaire ' + esc(c.partenaire || "") + "</p>" : "") + "</article>";
      }).join("") : '<p class="empty glass">Aucun résultat avec ces filtres.</p>';
    }

    $("#filtres").addEventListener("click", function (e) {
      var b = e.target.closest("[data-group]");
      if (b) {
        var g = b.getAttribute("data-group");
        state[g] = b.getAttribute("data-value");
        $$('[data-group="' + g + '"]').forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        render();
      }
      var s = e.target.closest("[data-rencontres]");
      if (s) {
        state.rencontres = !state.rencontres;
        s.setAttribute("aria-checked", String(state.rencontres));
        render();
      }
    });
    $("#resultats").addEventListener("click", function (e) {
      var lp = e.target.closest("[data-lien-partenaire]");
      if (lp) { track("shop_" + lp.getAttribute("data-lien-partenaire")); return; }
      var b = e.target.closest("[data-plan]");
      if (!b) return;
      var id = b.getAttribute("data-plan");
      var was = plan.indexOf(id) !== -1;
      plan = was ? plan.filter(function (x) { return x !== id; }) : plan.concat([id]);
      store.set("plan", plan);
      render();
      if (pr && c) c.from("profils").update({ explorer_plan: plan }).eq("id", pr.id).then(function (r) {
        if (r.error) toast("Ton plan n'a pas pu être enregistré : " + r.error.message); else pr.explorer_plan = plan;
      });
      if (!was) toast("Ajouté à ton plan d'orientation.");
    });
    $("#recherche").addEventListener("input", function (e) { state.q = e.target.value.trim(); render(); });
    /* Visiteur : catalogue flouté et inactif, message pour s'inscrire (règle du 01/12) */
    if (!pr) {
      render();
      var res = $("#resultats"), zone = document.createElement("div");
      zone.className = "zone-floue";
      res.parentNode.insertBefore(zone, res);
      zone.appendChild(res);
      res.classList.add("zone-floue__contenu");
      res.setAttribute("inert", ""); res.setAttribute("aria-hidden", "true");
      zone.insertAdjacentHTML("beforeend", '<section class="glass card flou-message" aria-labelledby="flou-explorer-titre"><span class="bubble">' + svg("lock", 20) + "</span>" +
        '<h2 id="flou-explorer-titre">Explorer est réservé aux étudiants inscrits</h2>' +
        '<p class="muted">Livres, formations, certifications, événements et stages choisis pour ton objectif, à ajouter à ton plan.</p>' +
        '<p class="flou-gratuit">' + ico("check") + PHRASE_GRATUIT + "</p>" +
        '<div class="pack__actions"><a class="btn" href="compte.html">Créer mon compte</a><a class="btn btn--ghost" href="compte.html#connexion">Me connecter</a></div></section>');
      ["#filtres", "#recherche", ".filters-toggle"].forEach(function (sel0) { var el = $(sel0); if (el) { el.setAttribute("inert", ""); el.classList.add("est-inactif"); } });
      $("#nb").textContent = "Catalogue réservé aux étudiants inscrits";
      var note = $("#catalogue-note"); if (note) note.hidden = true;
      return;
    }
    var tg = $(".filters-toggle");
    tg.addEventListener("click", function () {
      var f = $("#filtres");
      f.classList.toggle("is-open");
      tg.setAttribute("aria-expanded", String(f.classList.contains("is-open")));
    });
    render();
  }

  /* ---------- Investir ---------- */
  function pageInvestir() {
    var M = D.modules;
    var done = store.get("modules", 2);

    function renderModules() {
      $("#modules").innerHTML = M.map(function (m, i) {
        var cls = i < done ? " is-done" : (i === done ? " is-now" : "");
        var etat = i < done ? " · fait" : (i === done ? " · à suivre" : "");
        return '<li><button type="button" class="module' + cls + '" data-module="' + i + '"><small>' + (i < 9 ? "0" : "") + (i + 1) + esc(etat) + "</small><strong>" + esc(m[0]) + "</strong><span>" + esc(m[1]) + "</span></button></li>";
      }).join("");
      $("#progression").textContent = "Initiation : " + done + " module" + (done > 1 ? "s" : "") + " sur " + M.length;
      $("#barre").setAttribute("aria-valuemax", M.length);
      var bar = $("#barre");
      bar.setAttribute("aria-valuenow", done);
      bar.firstElementChild.style.width = (done / M.length * 100) + "%";
    }
    $("#modules").addEventListener("click", function (e) {
      var b = e.target.closest("[data-module]");
      if (!b) return;
      var i = Number(b.getAttribute("data-module"));
      if (i < done) { toast("Module « " + M[i][0] + " » déjà terminé."); return; }
      if (i > done) { toast("Termine d'abord « " + M[done][0] + " »."); return; }
      done += 1;
      store.set("modules", done);
      renderModules();
      toast(done === M.length ? "Initiation terminée. Bravo !" : "Module « " + M[i][0] + " » terminé.");
    });

    var familles = ["Tout"].concat(D.partenaires.map(function (p) { return p.famille; }).filter(function (f, i, a) { return a.indexOf(f) === i; }));
    var famille = "Tout";
    $("#familles").innerHTML = familles.map(function (f, i) {
      return '<button type="button" class="chip" data-famille="' + esc(f) + '" aria-pressed="' + (i === 0) + '">' + esc(f) + "</button>";
    }).join("");
    function risque(p) {
      var bars = "";
      for (var i = 1; i <= 5; i++) bars += '<i class="' + (i <= p.risque ? "on" : "") + '"></i>';
      return '<div class="risk"><span class="risk__bars" role="img" aria-label="Niveau de risque ' + p.risque + ' sur 5">' + bars + "</span><span>" + esc(p.risqueTxt) + "</span></div>";
    }
    function renderPartenaires() {
      $("#partenaires").innerHTML = D.partenaires.filter(function (p) { return famille === "Tout" || p.famille === famille; }).map(function (p) {
        return '<article class="partner glass"><div class="partner__head"><span class="tile">' + svg(p.icone, 20) + "</span>" +
          '<span><span class="partner__name">' + esc(p.nom) + '</span><span class="muted">' + esc(p.categorie) + "</span></span></div>" +
          tags([[p.offre, true]]) + '<p class="sub">' + esc(p.detail) + "</p>" +
          risque(p) + '<span class="partner__horizon">' + ico("cal") + esc(p.horizon) + "</span>" +
          '<button type="button" class="btn btn--ghost" data-toast="' + esc(p.toast || "Demande envoyée : le partenaire t'envoie les conditions de l'offre Hive.") + '">' + esc(p.cta || "Découvrir l'offre") + "</button></article>";
      }).join("");
    }
    $("#familles").addEventListener("click", function (e) {
      var b = e.target.closest("[data-famille]");
      if (!b) return;
      famille = b.getAttribute("data-famille");
      $$("#familles [data-famille]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      renderPartenaires();
    });
    renderPartenaires();
    renderModules();
  }

  /* ---------- Lancement ---------- */
  if (/type=recovery/.test(window.location.hash) && PAGE !== "compte") window.location.replace("compte.html" + window.location.hash);
  adressesCourtes();
  shell();
  initDictee();
  consentement();
  /* ---------- Proposer un logement : propriétaires et agences ---------- */
  function pageProposer() {
    var root = $("#proposer"), c = sb();
    function formulaire() {
      root.innerHTML = '<form class="glass card stack" id="form-proposer" novalidate>' +
        '<div class="form-grid">' +
        champ("Prénom *", '<input name="prenom" required maxlength="60" autocomplete="given-name">') +
        champ("Nom *", '<input name="nom" required maxlength="60" autocomplete="family-name">') +
        champ("Ville *", '<input name="ville" required maxlength="80" placeholder="Ex. Lyon, Bordeaux, Paris">') +
        champ("Téléphone *", '<input name="telephone" type="tel" required maxlength="30" autocomplete="tel">') +
        "</div>" +
        champ("Votre logement en quelques mots", '<textarea name="message" maxlength="2000" placeholder="Propriétaire ou agence, type de logement, adresse ou quartier, loyer, date de disponibilité…"></textarea>') + zoneDictee() +
        '<label class="check-line check-line--light"><input type="checkbox" name="consentement" required><span>J\'accepte que Hive me recontacte au sujet de ce logement (<a href="cgu.html#donnees" target="_blank" rel="noopener">données personnelles</a>).</span></label>' +
        '<p class="form-error" role="alert" id="proposer-erreur"></p>' +
        '<button type="submit" class="btn">Envoyer à Hive</button></form>';
    }
    formulaire();
    root.addEventListener("submit", async function (e) {
      e.preventDefault();
      var f = e.target, err = $("#proposer-erreur");
      err.textContent = "";
      if (!f.checkValidity()) { f.reportValidity(); return; }
      if (!c) { err.textContent = "L'envoi n'est pas possible pour le moment. Écrivez à " + D.contact + "."; return; }
      var btn = f.querySelector('[type="submit"]'), source = "contact";
      btn.disabled = true; btn.textContent = "Envoi…";
      var ins = await c.from("logements_proposes").insert({
        source: source, nom: (f.prenom.value.trim() + " " + f.nom.value.trim()).trim(), telephone: f.telephone.value.trim(),
        ville: f.ville.value.trim(), message: f.message.value.trim() || null, consentement: f.consentement.checked
      });
      if (ins.error) { btn.disabled = false; btn.textContent = "Envoyer à Hive"; err.textContent = "L'envoi n'a pas marché. Vérifiez les champs et réessayez."; return; }
      track("logement_propose_" + source);
      root.innerHTML = '<section class="glass card wait"><span class="bubble">' + svg("check", 22) + "</span><h2>Merci, c'est bien reçu</h2>" +
        '<p class="sub">Hive vous recontacte rapidement pour en savoir plus sur le logement.</p><button type="button" class="btn btn--ghost" data-encore>Proposer un autre logement</button></section>';
      root.querySelector("[data-encore]").addEventListener("click", formulaire);
    });
  }

  /* ---------- Conditions d'utilisation ---------- */
  function pageCgu() {
    $$("[data-editeur]").forEach(function (el) { el.textContent = D.editeur || el.textContent; });
    $$("[data-contact]").forEach(function (el) {
      el.innerHTML = D.contact ? '<a href="mailto:' + esc(D.contact) + '">' + esc(D.contact) + "</a>" : "l'équipe Hive";
    });
    var b = $("[data-consent-reset]");
    if (b) b.addEventListener("click", function () {
      if (window.clarity) {
        try { window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" }); window.clarity("consent", false); } catch (e) { /* rien */ }
      }
      store.set("consentement", null);
      window.location.reload();
    });
  }

  var PAGES = { logements: pageLogements, logement: pageLogement, marche: pageMarche, parcours: pageParcours, explorer: pageExplorer, investir: pageInvestir, compte: pageCompte, admin: pageAdmin, cgu: pageCgu, proposer: pageProposer, appartement: pageAppartement };
  (async function () {
    var ctx = await contexte();
    majShell(ctx);
    if (BIENTOT[PAGE] && !ctx.admin) { pageBientot(PAGE); document.body.classList.remove("attente-acces"); return; }
    document.body.classList.remove("attente-acces");
    if (PAGES[PAGE]) PAGES[PAGE](ctx);
  })();
})();
