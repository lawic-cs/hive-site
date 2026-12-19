// Alertes mail pour l'équipe Hive : appelée par la base (déclencheurs et récap du matin), envoie via l'API Brevo.
// Secret nécessaire : BREVO_API_KEY. Chaque alerte n'est envoyée qu'une fois (table public.notifications).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const DESTINATAIRE = "loic.mellifere@outlook.fr";
const EXPEDITEUR = { name: "Hive", email: "contact@hive-student.fr" };
const SITE = "https://hive-student.fr/";
const ADMIN = SITE + "admin.html";
/* Postes de la base théorique (assets/js/carriere.js, 30/11) : M&A = parcours complet, les autres = parcours théorique.
   Un métier hors de ces listes (saisi dans « Autre ») = parcours à créer. À régénérer si carriere.js change. */
const POSTES_MA = ["Analyste M&A · Large Cap, bulge bracket", "Analyste M&A · Mid Cap", "Analyste M&A · Small Cap, boutique", "Analyste Corporate Finance · M&A régional", "Analyste M&A · secteur spécialisé"];
const POSTES_THEORIQUES = ["Analyste Private Equity · Large Cap", "Analyste Private Equity · Mid Cap", "Analyste Private Equity · Small Cap", "Analyste Search Fund, Lower Mid Market", "Analyste Venture Capital", "Analyste Equity Research", "Analyste Asset Management", "Trader, Sales", "Structureur", "Analyste Leveraged Finance", "Analyste Corporate Banking", "Analyste Project Finance", "Analyste crédit", "Contrôleur de gestion, FP&A", "Trésorier, Cash Manager", "Analyste Risk Management", "Consultant en stratégie · McKinsey, BCG, Bain", "Consultant en stratégie · cabinet Tier 2", "Consultant en stratégie · boutique", "Consultant en management", "Consultant en transformation", "Consultant en organisation", "Consultant en stratégie opérationnelle", "Consultant en transformation financière", "Consultant en opérations", "Consultant en transformation digitale", "Auditeur financier · Big Four", "Auditeur financier · Tier 2", "Consultant Transaction Services · Big Four", "Consultant Transaction Services · Tier 2", "Consultant Valuation, Financial Advisory", "Consultant Restructuring", "Auditeur interne", "Contrôleur financier", "Collaborateur en expertise comptable", "Fondateur, cofondateur", "Chief of Staff", "Venture Builder", "Entrepreneur in Residence", "Startup Operations Manager", "Innovation Manager", "Business Manager", "Chef de produit · grande consommation", "Brand Manager", "Product Marketing Manager", "Category Manager", "Responsable marketing digital", "Growth Marketing Manager", "CRM Manager", "Social Media Manager", "Chargé d'études marketing", "Media Planner", "Business Developer", "Sales Development Representative (SDR, BDR)", "Account Executive · SaaS", "Account Manager", "Key Account Manager", "Ingénieur d'affaires", "Responsable commercial", "Responsable grands comptes", "Responsable partenariats", "Business Analyst", "Data Analyst", "Product Manager", "Product Owner", "Consultant SI, AMOA", "Consultant ERP, SAP", "Data Project Manager", "Acheteur, Procurement Analyst", "Supply Chain Analyst", "Demand Planner", "Responsable logistique", "Operations Manager", "Responsable approvisionnement", "Consultant supply chain", "S&OP Analyst", "Responsable production", "Export Manager", "International Business Developer", "Area Sales Manager", "International Project Manager", "Talent Acquisition, recruteur", "Consultant RH", "HR Business Partner", "Compensation & Benefits Analyst", "Responsable formation, Learning & Development", "Responsable développement RH", "Responsable relations sociales", "Chef de produit · luxe", "Retail Manager · luxe", "Responsable merchandising", "Responsable communication", "Responsable événementiel", "Consultant en relations publiques", "Responsable sponsoring, partenariats", "Consultant ESG, RSE", "Analyste ESG", "Responsable RSE", "Consultant décarbonation", "Chargé de reporting extra-financier"];
const ALIAS_METIERS = ["M&A", "Trading", "Audit", "Transaction Services", "Conseil", "Marketing"];
function etatParcours(m?: string | null) {
  if (!m) return "";
  if (m === "M&A" || POSTES_MA.includes(m)) return "";
  if (ALIAS_METIERS.includes(m) || POSTES_THEORIQUES.includes(m)) return " (parcours théorique)";
  return " (parcours à créer)";
}
const TYPES = new Set(["compte_cree", "inscription_terminee", "suppression", "dossier_complete", "candidature", "proposition_non", "logement_propose", "campus_propose", "recap", "compte_valide", "candidature_recue", "signalement", "stage_signe", "recherche_stage", "rappel", "recherche_reprise", "recherche_rouge", "recherche_depassee", "relance_inscription"]);
// Mails envoyés à l'étudiant (les autres vont à l'équipe)
const POUR_ETUDIANT = new Set(["compte_valide", "candidature_recue", "rappel", "recherche_reprise", "recherche_rouge", "recherche_depassee", "relance_inscription"]);
/* Aperçu (19/12) : un id terminé par « :apercu » envoie le mail à l'admin sans les contrôles, seulement pour son propre profil */
const ADMIN_EMAIL = "lalande.loic@gmail.com";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

function json(d: unknown, s = 200) { return new Response(JSON.stringify(d), { status: s, headers: { "Content-Type": "application/json" } }); }
function esc(t: unknown) { return String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function dateFr(d?: string | null) { return d ? new Date(d.length === 10 ? d + "T12:00:00" : d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" }) : ""; }
function heureFr(d?: string | null) { return d ? new Date(d).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" }) : ""; }
function nom(p: any) { return ((p?.prenom || "") + " " + (p?.nom || "")).trim() || p?.email || "Étudiant"; }
const MOTIF: Record<string, string> = { logement: "Logement", parcours: "Parcours", "les deux": "Logement et parcours" };
const SOURCE: Record<string, string> = { proprietaire: "un propriétaire", agence: "une agence", eleve: "un étudiant qui part", contact: "un propriétaire ou une agence" };

function lignes(l: [string, string | null | undefined, boolean?][]) {
  return '<table style="border-collapse:collapse;width:100%;font-size:14px">' + l.filter((x) => x[1]).map((x) =>
    '<tr><td style="padding:6px 10px 6px 0;color:#6b645c;vertical-align:top;white-space:nowrap">' + esc(x[0]) + '</td><td style="padding:6px 0;color:#1f1b17">' + (x[2] ? x[1] : esc(x[1])) + "</td></tr>").join("") + "</table>";
}
function bouton(href: string, txt: string, clair = false) {
  return '<a href="' + esc(href) + '" style="display:inline-block;margin:4px 8px 4px 0;padding:10px 16px;border-radius:20px;text-decoration:none;font-weight:600;font-size:14px;' +
    (clair ? "border:1px solid #3b2f27;color:#3b2f27" : "background:#3b2f27;color:#fff") + '">' + esc(txt) + "</a>";
}
function lien(href: string | null | undefined, txt: string) { return href ? '<a href="' + esc(href) + '">' + esc(txt) + "</a>" : ""; }
function page(titre: string, intro: string, corps: string, email?: string | null) {
  return '<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;padding:20px;color:#1f1b17">' +
    '<div style="font-size:12px;letter-spacing:.08em;color:#8a8178;text-transform:uppercase">Hive · alerte équipe</div>' +
    (email ? '<p style="margin:8px 0 0;font-size:17px;font-weight:700"><a href="mailto:' + esc(email) + '" style="color:#3b2f27">' + esc(email) + "</a></p>" : "") +
    '<h1 style="font-size:20px;margin:6px 0 4px">' + esc(titre) + "</h1>" + (intro ? '<p style="margin:0 0 14px;color:#4b443d">' + intro + "</p>" : "") + corps +
    '<p style="margin-top:22px;font-size:12px;color:#8a8178">Envoyé automatiquement par le site Hive. Espace Hive : <a href="' + ADMIN + '">' + ADMIN + "</a></p></div>";
}
function pageEtudiant(titre: string, corps: string) {
  return '<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;padding:20px;color:#1f1b17;font-size:15px;line-height:1.5">' +
    '<div style="font-size:13px;letter-spacing:.12em;color:#8a8178;font-weight:700">HIVE</div>' +
    '<h1 style="font-size:21px;margin:8px 0 12px">' + esc(titre) + "</h1>" + corps +
    '<p style="margin-top:24px;font-size:12px;color:#8a8178">Tu reçois ce mail parce que tu as un compte sur Hive. Une question ? Réponds simplement à ce mail.</p></div>';
}
async function campusNom(id?: string | null) {
  if (!id) return "";
  const { data } = await sb.from("campus").select("nom, statut").eq("id", id).maybeSingle();
  return data ? data.nom + (data.statut === "proposé" ? " (à valider)" : "") : "";
}
/* Zone de recherche de l'élève (15/12) : campus, lieu de stage ou autre endroit, avec la distance au logement si on la connaît */
function zoneTxt(p: any, l?: any) {
  const r = (p.zone_rayon_km || 12) + " km";
  let lat = null, lon = null, txt = "";
  if (p.zone_type === "stage" && p.stage_lat != null) { lat = p.stage_lat; lon = p.stage_lon; txt = "Près de son stage" + (p.stage_lieu ? " · " + p.stage_lieu : "") + (p.stage_entreprise ? " (" + p.stage_entreprise + ")" : ""); }
  else if (p.zone_type === "autre" && p.zone_lat != null) { lat = p.zone_lat; lon = p.zone_lon; txt = p.zone_label || "Autre endroit"; }
  else txt = "Près de son campus";
  txt += " · " + r + " maximum";
  if (l && l.lat != null && lat != null) {
    const R = 6371, dLa = (l.lat - lat) * Math.PI / 180, dLo = (l.lon - lon) * Math.PI / 180;
    const h = Math.sin(dLa / 2) ** 2 + Math.cos(lat * Math.PI / 180) * Math.cos(l.lat * Math.PI / 180) * Math.sin(dLo / 2) ** 2;
    txt += " · logement à " + (2 * R * Math.asin(Math.sqrt(h))).toFixed(1).replace(".", ",") + " km";
  }
  return txt;
}
function ficheEtudiant(p: any, campus: string, l?: any) {
  return lignes([
    ["Email", p.email ? '<a href="mailto:' + esc(p.email) + '">' + esc(p.email) + "</a>" : "", true],
    ["Téléphone", p.telephone ? '<a href="tel:' + esc(p.telephone) + '">' + esc(p.telephone) + "</a>" : "", true],
    ["Programme", p.programme], ["Campus", campus], ["Zone de recherche", p.motif === "parcours" ? "" : zoneTxt(p, l)], ["Ce qui l'amène", MOTIF[p.motif] || ""],
    ["Recherche", p.motif === "parcours" ? "" : p.statut_recherche],
    ["Budget max", p.budget_max ? p.budget_max + " € CC" : ""], ["Entrée", dateFr(p.date_entree)], ["Durée", p.duree],
    ["Garantie", (p.garantie || "") + (p.visale_visa ? " · visa " + p.visale_visa : "")],
    ["Dossier", p.dossier_lien ? lien(p.dossier_lien, "Ouvrir le DossierFacile") : (p.motif === "parcours" ? "" : "pas encore de DossierFacile"), true],
    ["Métier visé", (p.metier_vise || "") + etatParcours(p.metier_vise)],
    ["LinkedIn", lien(p.linkedin_url, "Voir le profil"), true], ["Objectif", p.objectif],
  ]);
}

/* Seuils « quand chercher » (reglages), en jours avant la date d'entrée */
async function seuils() {
  const { data } = await sb.from("reglages").select("cle, nombre").in("cle", ["recherche_tot_jours", "recherche_rouge_jours", "recherche_avance_equipe_jours"]);
  const v = (k: string, d: number) => ((data || []).find((x: any) => x.cle === k)?.nombre ?? d);
  return { tot: v("recherche_tot_jours", 90), rouge: v("recherche_rouge_jours", 45), avance: v("recherche_avance_equipe_jours", 5) };
}
function joursAvant(d: string) {
  const auj = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Paris" });
  return Math.round((Date.parse(d + "T12:00:00Z") - Date.parse(auj + "T12:00:00Z")) / 864e5);
}
async function construire(type: string, id: string): Promise<{ sujet: string; html: string; a?: string; email?: string } | null> {
  if (["compte_cree", "inscription_terminee", "suppression", "dossier_complete", "compte_valide"].includes(type)) {
    const { data: p } = await sb.from("profils").select("*").eq("id", id).maybeSingle();
    if (!p) return null;
    const campus = await campusNom(p.campus_id);
    if (type === "compte_cree") return { sujet: "[Hive] " + p.email + " · nouveau compte", html: page("Nouveau compte créé", "Quelqu'un vient de créer son compte. L'inscription n'est pas encore terminée.", lignes([["Créé le", heureFr(p.created_at)]]) + bouton(ADMIN + "#eleves", "Voir dans l'Espace Hive"), p.email) };
    if (type === "inscription_terminee") return { sujet: (p.statut_compte === "validé" ? "[Hive] Nouvel inscrit : " : "[Hive] À valider : ") + nom(p) + (p.motif ? " (" + (MOTIF[p.motif] || p.motif) + ")" : ""), html: page("Inscription terminée : " + nom(p), (p.statut_compte === "validé" ? "Compte validé automatiquement (validation automatique active) : rien à faire, sauf si le profil pose problème." : "Le site lui a promis un accès sous 24 h."), ficheEtudiant(p, campus) + "<p>" + bouton(ADMIN + "#a-valider", "Valider dans l'Espace Hive") + "</p>", p.email) };
    if (type === "suppression") return { sujet: "[Hive] Demande de suppression : " + nom(p), html: page("Demande de suppression de compte", "Le compte est déjà désactivé. Les données sont à effacer dans le mois (Supabase, Authentication, Users).", lignes([["Étudiant", nom(p)], ["Demandé le", heureFr(p.suppression_demandee_le)]]), p.email) };
    if (type === "compte_valide") {
      if (!p.email || p.statut_compte !== "validé") return null;
      const parcours = p.motif === "parcours";
      return { a: p.email, sujet: "Ton compte Hive est validé", html: pageEtudiant("Bienvenue sur Hive, " + (p.prenom || "") + " !",
        "<p>Ton compte est validé. " + (parcours ? "Ton parcours t'attend, et tu as aussi accès à toutes les annonces de logement si tu en as besoin." : "Tu as maintenant accès à toutes les annonces, avec les adresses, les photos et le bouton Postuler.") + "</p>" +
        (!parcours && !p.dossier_lien ? "<p>Pense à compléter ton dossier (garantie et lien DossierFacile) : les agences étudient d'abord les dossiers complets.</p>" : "") +
        "<p>" + bouton(parcours ? SITE + "parcours.html" : SITE + "index.html", parcours ? "Voir mon parcours" : "Voir les logements") + "</p>") };
    }
    return { sujet: "[Hive] Dossier complété : " + nom(p), html: page("Dossier complété : " + nom(p), "Son lien DossierFacile vient d'être ajouté.", ficheEtudiant(p, campus) + bouton(ADMIN + "#eleves", "Voir dans l'Espace Hive"), p.email) };
  }
  if (type === "candidature" || type === "candidature_recue") {
    const { data: c } = await sb.from("candidatures").select("*").eq("id", id).maybeSingle();
    if (!c) return null;
    const [{ data: p }, { data: l }] = await Promise.all([
      sb.from("profils").select("*").eq("id", c.user_id).maybeSingle(),
      sb.from("logements").select("id, titre, prix, agence, agence_email, ref, lien, arrondissement, lat, lon").eq("id", c.logement_id).maybeSingle(),
    ]);
    if (!p || !l) return null;
    if (type === "candidature_recue") {
      if (!p.email) return null;
      const visite = c.type === "visite";
      return { a: p.email, sujet: (visite ? "Ta demande de visite pour " : "Ta candidature pour ") + l.titre + " est bien reçue", html: pageEtudiant((visite ? "Demande de visite reçue" : "Candidature reçue") + ", " + (p.prenom || "") + " !",
        "<p>Hive a bien reçu ta " + (visite ? "demande de visite" : "candidature") + " pour <strong>« " + esc(l.titre) + " »</strong> (" + esc(l.prix) + " € par mois charges comprises" + (l.arrondissement ? ", " + esc(l.arrondissement) : "") + ").</p>" +
        "<p>Prochaine étape : Hive présente ton dossier " + (l.agence ? "à " + esc(l.agence) : "au propriétaire") + " et revient vers toi rapidement, en général sous 48 h.</p>" +
        (!p.dossier_lien ? '<p style="padding:10px 12px;border:1px solid #d9782d;border-radius:10px">Ton dossier n\'est pas encore complet : ajoute ta garantie et ton lien DossierFacile pour que l\'agence puisse étudier ta candidature.</p>' : "") +
        "<p>" + bouton(SITE + "compte.html", p.dossier_lien ? "Suivre ma candidature" : "Compléter mon dossier") + "</p>") };
    }
    const campus = await campusNom(p.campus_id);
    const resume = "Bonjour,\n\nJe vous présente " + nom(p) + ", étudiant" + (p.programme ? " en " + p.programme : "") + (campus ? " (" + campus.replace(" (à valider)", "") + ")" : "") +
      ", intéressé par votre annonce « " + l.titre + " »" + (l.ref ? " (réf. " + l.ref + ")" : "") + ".\n\n" +
      (p.zone_type === "stage" && p.stage_lieu ? "Il cherche un logement près de son lieu de stage : " + p.stage_lieu + (p.stage_debut ? ", à partir du " + dateFr(p.stage_debut) : "") + ".\n" :
        (p.zone_type === "autre" && p.zone_label ? "Il cherche un logement près de : " + p.zone_label + ".\n" : "")) +
      (p.date_entree ? "Entrée souhaitée : " + dateFr(p.date_entree) + "\n" : "") + (p.duree ? "Durée : " + p.duree + "\n" : "") +
      (p.garantie ? "Garantie : " + p.garantie + (p.visale_visa === "obtenu" ? " (visa obtenu)" : "") + "\n" : "") +
      (p.dossier_lien ? "Dossier complet et vérifié (DossierFacile) : " + p.dossier_lien + "\n" : "") +
      (p.telephone ? "Téléphone : " + p.telephone + "\n" : "") + "Email : " + p.email + "\n\n" +
      (c.message ? "Son message : « " + c.message + " »\n\n" : "") + "Pouvez-vous me dire si une visite est possible ?\n\nBien cordialement,\nLoïc, Hive";
    const transmettre = l.agence_email ? "mailto:" + l.agence_email + "?subject=" + encodeURIComponent("Candidature pour " + l.titre + (l.ref ? " (réf. " + l.ref + ")" : "") + " - " + nom(p)) + "&body=" + encodeURIComponent(resume) : "";
    return {
      sujet: "[Hive] " + (c.type === "visite" ? "Demande de visite" : "Candidature") + " : " + nom(p) + " → " + l.titre,
      email: p.email,
      html: page((c.type === "visite" ? "Demande de visite" : "Nouvelle candidature") + " : " + nom(p), "Pour « " + esc(l.titre) + " » · " + esc(l.prix) + " € CC · " + esc(l.arrondissement || "") + " · " + esc(l.agence || "particulier") + (l.ref ? " · réf. " + esc(l.ref) : "") + (l.lien ? " · " + lien(l.lien, "annonce") : ""),
        (c.message ? '<p style="padding:10px 12px;background:#f3eee8;border-radius:10px;margin:0 0 12px">« ' + esc(c.message) + " »</p>" : "") +
        (c.disponibilites ? "<p>Disponibilités : " + esc(c.disponibilites) + "</p>" : "") + ficheEtudiant(p, campus, l) +
        (!p.dossier_lien ? '<p style="color:#b45309"><strong>Dossier incomplet :</strong> pas encore de lien DossierFacile.</p>' : "") +
        "<p>" + (transmettre ? bouton(transmettre, "Transmettre à " + (l.agence || "l'agence")) : "") + bouton(ADMIN + "#candidatures", "Suivre dans l'Espace Hive", !!transmettre) + "</p>", p.email),
    };
  }
  if (type === "proposition_non") {
    const { data: x } = await sb.from("propositions").select("*").eq("id", id).maybeSingle();
    if (!x) return null;
    const [{ data: p }, { data: l }] = await Promise.all([sb.from("profils").select("*").eq("id", x.user_id).maybeSingle(), sb.from("logements").select("titre, prix").eq("id", x.logement_id).maybeSingle()]);
    return { sujet: "[Hive] Non à ta proposition : " + nom(p) + " → " + (l?.titre || ""), html: page(nom(p) + " a dit non", "À ta proposition « " + esc(l?.titre || "") + " » (" + esc(l?.prix || "") + " € CC). Une autre idée à lui proposer ?", bouton(ADMIN, "Proposer autre chose"), p?.email) };
  }
  if (type === "logement_propose") {
    const { data: o } = await sb.from("logements_proposes").select("*").eq("id", id).maybeSingle();
    if (!o) return null;
    return {
      sujet: "[Hive] Logement proposé par " + SOURCE[o.source] + " : " + [o.type, o.ville].filter(Boolean).join(", "),
      html: page("Logement proposé par " + SOURCE[o.source], o.source === "eleve" ? "Un étudiant quitte son logement : un relais possible pour le suivant." : "", lignes([
        ["Contact", o.nom + (o.agence ? " · " + o.agence : "")],
        ["Email", o.email ? '<a href="mailto:' + esc(o.email) + '">' + esc(o.email) + "</a>" : "", true],
        ["Téléphone", o.telephone ? '<a href="tel:' + esc(o.telephone) + '">' + esc(o.telephone) + "</a>" : "", true],
        ["Ville", o.ville], ["Adresse", o.adresse], ["Type", o.type], ["Surface", o.surface ? o.surface + " m²" : ""], ["Loyer CC", o.loyer_cc ? o.loyer_cc + " €/mois" : ""],
        ["Meublé", o.meuble], [o.source === "eleve" ? "Départ le" : "Disponible le", dateFr(o.dispo_le)],
        ["Propriétaire ou agence", o.contact_proprio], ["Accord pour être contacté", o.source === "eleve" ? (o.proprio_ok ? "oui" : "pas encore") : ""], ["Message", o.message],
      ]) + bouton(ADMIN + "#offres", "Voir dans l'Espace Hive"), o.email),
    };
  }
  if (type === "campus_propose") {
    const { data: x } = await sb.from("campus").select("*").eq("id", id).maybeSingle();
    if (!x || x.statut !== "proposé") return null;
    const { data: p } = x.propose_par ? await sb.from("profils").select("prenom, nom, email").eq("id", x.propose_par).maybeSingle() : { data: null };
    return { sujet: "[Hive] Campus à valider : " + x.nom, html: page("Nouveau campus proposé", "", lignes([["Campus", x.nom], ["Lieu", x.lieu], ["Proposé par", p ? nom(p) : ""]]) + bouton(ADMIN + "#campus", "Valider dans l'Espace Hive"), p?.email) };
  }
  /* Étapes de la recherche (19/12) : mails à l'élève à 90 jours, 45 jours, et après la date d'entrée sans logement.
     id = "profil:date d'entrée" ; rien si la date a changé, si l'élève est logé, ne cherche plus ou refuse les mails. */
  if (type === "recherche_reprise" || type === "recherche_rouge" || type === "recherche_depassee") {
    const [pid, d, mode] = id.split(":");
    const { data: p } = await sb.from("profils").select("*").eq("id", pid).maybeSingle();
    const apercu = mode === "apercu" && p?.email === ADMIN_EMAIL;
    if (!apercu) {
      if (!p || !p.email || !p.mails_ok || p.suivi_statut || (p.statut_recherche && p.statut_recherche !== "je recherche")) return null;
      if ((p.date_entree || p.stage_debut) !== d) return null;
    }
    const s = await seuils();
    const date = dateFr(d), lieu = p.zone_type === "stage" && p.stage_lieu ? "près de ton stage (" + p.stage_lieu + ")" : (p.zone_type === "autre" && p.zone_label ? "près de " + p.zone_label : "près de ton campus");
    const moins = (n: number) => { const x = new Date(d + "T12:00:00"); x.setDate(x.getDate() - n); return dateFr(x.toISOString().slice(0, 10)); };
    const dossier = p.dossier_lien ? "" : "<li>Complète ton dossier sur DossierFacile (gratuit) et ajoute le lien dans ton compte : les agences étudient d'abord les dossiers complets.</li>";
    const garant = p.garantie ? "" : "<li>Prévois ton garant : un proche, ou la garantie Visale, gratuite pour les moins de 30 ans.</li>";
    const pied = '<p style="font-size:12px;color:#8a8178">Tu ne veux plus recevoir ces conseils ? Décoche « Recevoir les conseils de Hive par mail » dans ton compte.</p>';
    if (type === "recherche_reprise") return { a: p.email, sujet: "Ton logement pour le " + date + " : on s'y met", html: pageEtudiant("On prépare ta recherche, " + (p.prenom || "") + " !",
      "<p>Ton entrée est prévue le <strong>" + esc(date) + "</strong>, " + esc(lieu) + ". Les logements sont annoncés environ 1 mois avant de se libérer : les premiers, libérés par d'autres élèves, arrivent maintenant, et ils seront nombreux à partir du <strong>" + esc(moins(s.rouge)) + "</strong>.</p>" +
      "<p>Pour être prêt le jour où le bon logement sort :</p><ul style=\"padding-left:18px\">" + dossier + garant +
      "<li>Vérifie ta zone de recherche, ton budget et ta date d'entrée dans ton compte.</li></ul>" +
      "<p>" + bouton(SITE + "index.html", "Voir les logements") + bouton(SITE + "compte.html", "Mon compte", true) + "</p>" + pied) };
    if (type === "recherche_rouge") return { a: p.email, sujet: "C'est le moment de trouver ton logement", html: pageEtudiant("C'est le moment, " + (p.prenom || "") + " !",
      "<p>Ton entrée est prévue le <strong>" + esc(date) + "</strong>. Les offres pour ta date sont là, et les bons logements partent en quelques jours.</p>" +
      "<ul style=\"padding-left:18px\"><li>Regarde les annonces chaque jour et postule vite.</li>" + dossier + garant + "<li>Une question, un doute sur une annonce ? Réponds simplement à ce mail.</li></ul>" +
      "<p>" + bouton(SITE + "index.html", "Voir les logements") + "</p>" + pied) };
    return { a: p.email, sujet: "Où en es-tu de ta recherche de logement ?", html: pageEtudiant("Où en es-tu, " + (p.prenom || "") + " ?",
      "<p>Ta date d'entrée (le " + esc(date) + ") est passée. Dis-nous où tu en es, en répondant simplement à ce mail :</p>" +
      "<ul style=\"padding-left:18px\"><li>tu as trouvé un logement (grâce à Hive ou ailleurs) ;</li><li>tu cherches encore : indique ta nouvelle date ;</li><li>tu n'as plus besoin de logement.</li></ul>" +
      "<p>" + bouton(SITE + "compte.html", "Mettre à jour ma date") + "</p>" + pied) };
  }
  /* Inscription non terminée (19/12) : une relance, 48 h après la création du compte */
  if (type === "relance_inscription") {
    const [pid, mode] = id.split(":");
    const { data: p } = await sb.from("profils").select("*").eq("id", pid).maybeSingle();
    const apercu = mode === "apercu" && p?.email === ADMIN_EMAIL;
    if (!p || !p.email || (!apercu && (!p.mails_ok || p.est_test || p.statut_compte !== "en attente" || p.etape === "en attente"))) return null;
    const ETAPE: Record<string, string> = { bienvenue: "te présenter (école, campus, ce qui t'amène)", criteres: "indiquer tes critères de logement", dossier: "préparer ton dossier (garantie)", parcours: "choisir le métier que tu vises" };
    const reste = ETAPE[p.etape] || "terminer ton inscription";
    return { a: p.email, sujet: "Ton inscription Hive n'est pas terminée", html: pageEtudiant("Il ne te reste presque rien" + (p.prenom ? ", " + p.prenom : "") + " !",
      "<p>Tu as commencé ton inscription sur Hive, mais elle n'est pas terminée. Il te reste à <strong>" + esc(reste) + "</strong> : 1 minute suffit.</p>" +
      "<p>Ensuite, tu accèdes " + (p.motif === "parcours" ? "à ton parcours carrière sur mesure" : (p.motif === "logement" ? "à toutes les annonces vérifiées, avec les adresses et le bouton Postuler" : "aux annonces vérifiées et à ton parcours carrière")) + ". C'est gratuit.</p>" +
      "<p>" + bouton(SITE + "compte.html", "Terminer mon inscription") + "</p>" +
      "<p>Un souci sur un champ ? Réponds simplement à ce mail, on t'aide.</p>") };
  }
  if (type === "stage_signe" || type === "recherche_stage" || type === "rappel") {
    const { data: p } = await sb.from("profils").select("*").eq("id", id.split(":")[0]).maybeSingle();
    if (!p) return null;
    if (type === "rappel") {
      const liste: any[] = Array.isArray(p.parcours_a_faire) ? p.parcours_a_faire : [];
      if (!p.rappel_hebdo || !p.email || !liste.length) return null;
      const item = (x: any, i: number, fort: boolean) => '<li style="margin:0 0 10px">' + (fort ? "<strong>" + esc(x.titre) + "</strong>" : esc(x.titre)) +
        (x.detail ? '<br><span style="color:#6b645c;font-size:13px">' + esc(x.detail) + (x.quand ? " \u00b7 " + esc(x.quand) : "") + "</span>" : "") + "</li>";
      return { a: p.email, sujet: "Ta semaine Hive : ce qu'il te reste \u00e0 faire", html: pageEtudiant("Ta semaine, " + (p.prenom || "") + " !",
        "<p>Les 3 actions qui comptent maintenant :</p><ol style=\"padding-left:18px;margin:0 0 12px\">" + liste.slice(0, 3).map((x, i) => item(x, i, true)).join("") + "</ol>" +
        (liste.length > 3 ? "<p>Et ensuite, ce semestre :</p><ul style=\"padding-left:18px;margin:0 0 12px\">" + liste.slice(3, 8).map((x, i) => item(x, i, false)).join("") + "</ul>" : "") +
        "<p>Pas besoin d'y passer ta vie : quelques heures par semaine suffisent.</p>" +
        "<p>" + bouton(SITE + "parcours.html", "Ouvrir mon parcours") + "</p>" +
        '<p style="font-size:12px;color:#8a8178">Tu re\u00e7ois ce rappel parce que tu l\'as activ\u00e9 dans Mon parcours. Pour l\'arr\u00eater, d\u00e9coche \u00ab Rappel par mail chaque lundi \u00bb.</p>') };
    }
    const debut = dateFr(p.stage_debut);
    if (type === "stage_signe") return { sujet: "[Hive] Stage sign\u00e9 : " + nom(p) + (p.stage_lieu ? " \u00e0 " + p.stage_lieu : ""), html: page("Stage sign\u00e9 : " + nom(p), "Un point d\u00e9finitif : c'est le moment de lui trouver un logement l\u00e0-bas.",
      lignes([["Entreprise", p.stage_entreprise], ["Lieu", p.stage_lieu], ["D\u00e9but", debut], ["M\u00e9tier vis\u00e9", p.metier_vise], ["Recherche de logement", p.zone_type === "stage" ? "lanc\u00e9e autour du stage (" + (p.zone_rayon_km || 12) + " km)" : "pas encore lanc\u00e9e"]]) +
      bouton(ADMIN + "#eleves", "Voir dans l'Espace Hive"), p.email) };
    return { sujet: "[Hive] Recherche de logement pr\u00e8s du stage : " + nom(p) + (p.stage_lieu ? " \u00b7 " + p.stage_lieu : ""), html: page("Recherche de logement lanc\u00e9e pr\u00e8s du stage", "Hive s'est engag\u00e9 \u00e0 chercher son logement dans la ville du stage, aux bonnes dates.",
      lignes([["\u00c9tudiant", nom(p)], ["Lieu du stage", p.stage_lieu], ["Entreprise", p.stage_entreprise], ["Entr\u00e9e souhait\u00e9e", dateFr(p.date_entree || p.stage_debut)], ["Distance maximale", (p.zone_rayon_km || 12) + " km"], ["Budget max", p.budget_max ? p.budget_max + " \u20ac CC" : "\u00e0 demander"], ["Meubl\u00e9", p.meuble], ["Garantie", p.garantie]]) +
      bouton(ADMIN + "#eleves", "Voir dans l'Espace Hive"), p.email) };
  }
  if (type === "signalement") {
    const { data: x } = await sb.from("signalements").select("*").eq("id", id).maybeSingle();
    if (!x) return null;
    const { data: p } = x.user_id ? await sb.from("profils").select("prenom, nom, email, metier_vise, annee_actuelle").eq("id", x.user_id).maybeSingle() : { data: null };
    const retour = x.type === "retour";
    return {
      sujet: "[Hive] " + (retour ? "Difficulté sur un parcours" : "Erreur signalée") + " : " + (x.element || x.page || ""),
      html: page(retour ? "Un étudiant explique une difficulté sur son parcours" : "Erreur signalée sur le site", retour ? "Le site lui a promis une réponse par mail." : "",
        '<p style="padding:10px 12px;background:#f3eee8;border-radius:10px;margin:0 0 12px">« ' + esc(x.message) + " »</p>" +
        lignes([["Page", x.page], ["Élément", x.element], ["Étudiant", p ? nom(p) : ""], ["Métier visé", p?.metier_vise], ["Année", p?.annee_actuelle], ["Envoyé le", heureFr(x.created_at)]]) +
        (retour && p?.email ? bouton("mailto:" + p.email + "?subject=" + encodeURIComponent("Ton parcours Hive : " + (x.element || "")), "Lui répondre") : "") +
        bouton(ADMIN + "#signalements", "Voir dans l'Espace Hive", retour && !!p?.email), p?.email),
    };
  }
  if (type === "recap") {
    const hier = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
    const lundi = new Date().toLocaleDateString("fr-FR", { weekday: "long", timeZone: "Europe/Paris" }) === "lundi";
    const [att, cand, off, camp, sup, sig, met] = await Promise.all([
      sb.from("profils").select("prenom, nom, email, updated_at, motif").eq("statut_compte", "en attente").eq("etape", "en attente"),
      sb.from("candidatures").select("created_at, profils(prenom, nom, email), logements(titre)").eq("statut", "envoyée").lt("created_at", hier),
      sb.from("logements_proposes").select("source, ville, type, nom, created_at").eq("statut", "nouveau"),
      sb.from("campus").select("nom").eq("statut", "proposé"),
      sb.from("profils").select("prenom, nom, email, suppression_demandee_le").eq("statut_compte", "archivé"),
      sb.from("signalements").select("type, element, message").eq("statut", "nouveau"),
      lundi ? sb.from("profils").select("metier_vise").neq("statut_compte", "archivé").not("metier_vise", "is", null) : Promise.resolve({ data: [] }),
    ]);
    const blocs: string[] = [];
    function bloc(titre: string, items: string[], ancre: string) { if (items.length) blocs.push('<h2 style="font-size:16px;margin:18px 0 6px">' + esc(titre) + " (" + items.length + ')</h2><ul style="margin:0;padding-left:18px">' + items.map((i) => "<li>" + i + "</li>").join("") + "</ul>" + bouton(ADMIN + "#" + ancre, "Ouvrir", true)); }
    bloc("Comptes à valider", (att.data || []).map((p: any) => esc(nom(p)) + " · " + esc(MOTIF[p.motif] || "") + " · en attente depuis le " + esc(heureFr(p.updated_at))), "a-valider");
    bloc("Candidatures sans suite depuis plus de 24 h", (cand.data || []).map((c: any) => esc(nom(c.profils)) + " → " + esc(c.logements?.titre || "") + " · " + esc(heureFr(c.created_at))), "candidatures");
    bloc("Logements proposés à traiter", (off.data || []).map((o: any) => esc(SOURCE[o.source]) + " · " + esc([o.type, o.ville].filter(Boolean).join(", ")) + " · " + esc(o.nom)), "offres");
    bloc("Campus à valider", (camp.data || []).map((x: any) => esc(x.nom)), "campus");
    bloc("Signalements et difficultés à traiter", (sig.data || []).map((x: any) => esc((x.type === "retour" ? "Difficulté" : "Erreur") + " · " + (x.element || "") + " · " + String(x.message).slice(0, 80))), "signalements");
    const trier: Record<string, { libelle: string; n: number }> = {};
    (met.data || []).forEach((p: any) => {
      const m = String(p.metier_vise || "").trim();
      if (!m || m.toLowerCase() === "autre" || etatParcours(m) !== " (parcours à créer)") return;
      const k = m.toLowerCase();
      (trier[k] = trier[k] || { libelle: m, n: 0 }).n++;
    });
    bloc("Métiers « Autre » à trier (tri du lundi)", Object.values(trier).sort((a, b) => b.n - a.n).map((x) => esc(x.libelle) + " · " + x.n + " élève" + (x.n > 1 ? "s" : "")), "metiers");
    bloc("Données à effacer (suppression demandée)", (sup.data || []).map((p: any) => esc(nom(p)) + " · demandé le " + esc(heureFr(p.suppression_demandee_le))), "suppressions");
    /* Recherche de logement (19/12) : l'équipe est prévenue quelques jours avant l'élève (recherche_avance_equipe_jours), une fois par élève et par étape */
    const s = await seuils(), auj = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Paris" });
    const { data: cherchent } = await sb.from("profils").select("id, prenom, nom, email, telephone, date_entree, stage_debut, stage_lieu, zone_type, zone_label, dossier_lien, garantie, budget_max, relance_le, suivi_statut, est_test, motif, statut_recherche")
      .eq("statut_compte", "validé").is("suivi_statut", null);
    const actifs = (cherchent || []).filter((p: any) => !p.est_test && p.motif !== "parcours" && (!p.statut_recherche || p.statut_recherche === "je recherche"));
    const liste = actifs.filter((p: any) => p.date_entree || p.stage_debut);
    const cles = liste.flatMap((p: any) => ["reprise", "rouge", "depassee"].map((e) => "equipe_" + e + ":" + p.id + ":" + (p.date_entree || p.stage_debut)));
    const { data: deja } = cles.length ? await sb.from("notifications").select("cle").in("cle", cles) : { data: [] };
    const vus = new Set((deja || []).map((x: any) => x.cle)), nouvelles: string[] = [];
    const ligne = (p: any) => { const d = p.date_entree || p.stage_debut;
      return esc(nom(p)) + " · entrée le " + esc(dateFr(d)) + " (J-" + joursAvant(d) + ")" + (p.zone_type === "stage" && p.stage_lieu ? " · stage à " + esc(p.stage_lieu) : (p.zone_type === "autre" && p.zone_label ? " · " + esc(p.zone_label) : "")) +
        (p.budget_max ? " · " + p.budget_max + " €" : "") + " · " + (p.dossier_lien ? "dossier complet" : "<strong>dossier incomplet</strong>") + (p.garantie ? "" : " · <strong>sans garant</strong>") +
        (p.email ? ' · <a href="mailto:' + esc(p.email) + '">' + esc(p.email) + "</a>" : "") + (p.telephone ? " · " + esc(p.telephone) : ""); };
    function etape(e: string, test: (j: number) => boolean) {
      return liste.filter((p: any) => { const d = p.date_entree || p.stage_debut, c = "equipe_" + e + ":" + p.id + ":" + d; if (vus.has(c) || !test(joursAvant(d))) return false; nouvelles.push(c); return true; }).map(ligne);
    }
    const rouge = etape("rouge", (j) => j >= 0 && j <= s.rouge + s.avance);
    const reprise = etape("reprise", (j) => j > s.rouge + s.avance && j <= s.tot + s.avance);
    const depassee = etape("depassee", (j) => j < 0);
    function blocAFaire(titre: string, items: string[], todo: string) { if (items.length) blocs.push('<h2 style="font-size:16px;margin:18px 0 6px">' + esc(titre) + " (" + items.length + ')</h2><p style="margin:0 0 6px;color:#4b443d">À faire : ' + todo + '</p><ul style="margin:0;padding-left:18px">' + items.map((i) => "<li>" + i + "</li>").join("") + "</ul>" + bouton(ADMIN + "#eleves", "Ouvrir", true)); }
    blocAFaire("Reprise de contact : l'élève y entre dans " + s.avance + " jours ou moins", reprise, "le recontacter, vérifier son dossier et son garant, confirmer sa date, sa zone et son budget, repérer des logements qui se libèrent à sa date.");
    blocAFaire("Période rouge : moins de " + (s.rouge + s.avance) + " jours avant l'entrée", rouge, "lui proposer des logements chaque semaine, l'appeler si son dossier est incomplet, transmettre ses candidatures le jour même.");
    blocAFaire("Date d'entrée passée, sans logement indiqué", depassee, "savoir où il en est (logé grâce à Hive, ailleurs, toujours en recherche), puis passer sa fiche en Logé ou Perdu, ou noter sa nouvelle date.");
    const relances = actifs.filter((p: any) => p.relance_le && p.relance_le <= auj).map((p: any) => ligne(p) + " · relance prévue le " + esc(dateFr(p.relance_le)));
    bloc("Relances du jour", relances, "eleves");
    if (!blocs.length) return null;
    if (nouvelles.length) await sb.from("notifications").upsert(nouvelles.map((cle) => ({ cle, type: "recap", envoye: true })), { onConflict: "cle", ignoreDuplicates: true });
    return { sujet: "[Hive] Ce qui t'attend ce matin", html: page("Ce qui t'attend ce matin", "Le point quotidien sur ce qui n'a pas encore été traité.", blocs.join("")) };
  }
  return null;
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return json({ erreur: "methode" }, 405);
  let b: { type?: string; id?: string };
  try { b = await req.json(); } catch { return json({ erreur: "requete" }, 400); }
  const type = String(b?.type || ""), id = String(b?.id || "").slice(0, 64);
  if (!TYPES.has(type) || !id) return json({ erreur: "parametres" }, 400);
  const cleBrevo = Deno.env.get("BREVO_API_KEY");
  if (!cleBrevo) return json({ erreur: "cle_absente" }, 503);

  // Une seule alerte par événement
  const cle = type + ":" + id;
  const { data: reserve } = await sb.from("notifications").insert({ cle, type }).select("cle").maybeSingle();
  if (!reserve) return json({ deja: true });

  const mail = await construire(type, id);
  if (mail && id.endsWith(":apercu")) mail.sujet = "[Aperçu] " + mail.sujet;
  if (!mail) { await sb.from("notifications").update({ envoye: false, erreur: "rien à envoyer" }).eq("cle", cle); return json({ rien: true }); }
  const r = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": cleBrevo, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      sender: EXPEDITEUR,
      to: [POUR_ETUDIANT.has(type) && mail.a ? { email: mail.a } : { email: DESTINATAIRE, name: "Équipe Hive" }],
      replyTo: { email: DESTINATAIRE, name: "Hive" },
      subject: mail.sujet, htmlContent: mail.html, tags: [POUR_ETUDIANT.has(type) ? "hive-etudiant" : "hive-alerte", type],
    }),
  });
  if (!r.ok) {
    const t = await r.text();
    await sb.from("notifications").delete().eq("cle", cle);
    return json({ erreur: "brevo", statut: r.status, detail: t.slice(0, 300) }, 502);
  }
  await sb.from("notifications").update({ envoye: true }).eq("cle", cle);
  return json({ envoye: true });
});
