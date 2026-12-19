// Lecture du profil LinkedIn public d'un élève (19/12) : appelée par la base quand le lien change, ou par le site (« Mettre à jour depuis LinkedIn »).
// Passe par l'acteur Apify harvestapi/linkedin-profile-scraper (sans email, environ 0,004 $ par profil). Secret nécessaire : APIFY_TOKEN.
// Garde-fou de coût : au plus une lecture par profil et par jour, sauf si le lien a changé.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const ACTEUR = "harvestapi~linkedin-profile-scraper";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
function json(d: unknown, s = 200) { return new Response(JSON.stringify(d), { status: s, headers: { ...CORS, "Content-Type": "application/json" } }); }

const MOIS: Record<string, number> = { jan: 1, feb: 2, fév: 2, fev: 2, mar: 3, apr: 4, avr: 4, may: 5, mai: 5, jun: 6, juin: 6, jul: 7, juil: 7, aug: 8, aoû: 8, aou: 8, sep: 9, oct: 10, nov: 11, dec: 12, déc: 12 };
/* Date LinkedIn → "AAAA-MM" (ou "AAAA"), null si absente ou « Present » */
function date(d: any): string | null {
  if (!d) return null;
  const y = d.year || Number(String(d.text || "").match(/(19|20)\d\d/)?.[0]);
  if (!y) return null;
  let m = typeof d.month === "number" ? d.month : MOIS[String(d.month || d.text || "").trim().slice(0, 4).toLowerCase().replace(/\.$/, "")] || MOIS[String(d.month || d.text || "").trim().slice(0, 3).toLowerCase()];
  return m ? y + "-" + String(m).padStart(2, "0") : String(y);
}
function txt(v: unknown, n = 200) { const s = String(v ?? "").trim(); return s ? s.slice(0, n) : null; }
/* Résumé gardé dans profils.linkedin_data : seulement ce qui sert au parcours */
function resumer(p: any) {
  return {
    titre: txt(p.headline), lieu: txt(p.location?.linkedinText || p.location?.parsed?.text || p.location), en_recherche: !!p.openToWork,
    experiences: (p.experience || []).slice(0, 20).map((e: any) => ({ poste: txt(e.position), entreprise: txt(e.companyName), lieu: txt(e.location), debut: date(e.startDate), fin: date(e.endDate), duree: txt(e.duration, 60), type: txt(e.employmentType, 60) })),
    formations: (p.education || []).slice(0, 10).map((e: any) => ({ ecole: txt(e.schoolName || e.title), diplome: txt(e.degree), domaine: txt(e.fieldOfStudy), debut: date(e.startDate), fin: date(e.endDate) })),
    certifications: (p.certifications || []).slice(0, 20).map((c: any) => ({ nom: txt(c.title || c.name), emetteur: txt(c.issuedBy || c.authority || c.companyName), date: date(c.issuedAt || c.startDate) })),
    langues: (p.languages || []).slice(0, 10).map((l: any) => txt([l.name, l.proficiency].filter(Boolean).join(" · "), 80)),
    competences: (p.topSkills || []).slice(0, 10).map((s: any) => txt(typeof s === "string" ? s : s?.name, 80)).filter(Boolean),
  };
}

async function lire(id: string, url: string) {
  const cle = Deno.env.get("APIFY_TOKEN");
  if (!cle) { await sb.from("profils").update({ linkedin_etat: "clé Apify absente" }).eq("id", id); return; }
  const r = await fetch("https://api.apify.com/v2/acts/" + ACTEUR + "/run-sync-get-dataset-items?timeout=120", {
    method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + cle },
    body: JSON.stringify({ profileScraperMode: "Profile details no email ($4 per 1k)", queries: [url] }),
  });
  if (!r.ok) { await sb.from("profils").update({ linkedin_etat: "erreur Apify " + r.status, linkedin_lu_le: new Date().toISOString(), linkedin_url_lu: url }).eq("id", id); return; }
  const items = await r.json().catch(() => []);
  const p = Array.isArray(items) ? items.find((x: any) => x && (x.experience || x.education || x.headline)) : null;
  await sb.from("profils").update(p
    ? { linkedin_data: resumer(p), linkedin_etat: "lu", linkedin_lu_le: new Date().toISOString(), linkedin_url_lu: url }
    : { linkedin_data: null, linkedin_etat: "profil introuvable", linkedin_lu_le: new Date().toISOString(), linkedin_url_lu: url }).eq("id", id);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ erreur: "methode" }, 405);
  let b: { id?: string };
  try { b = await req.json(); } catch { return json({ erreur: "requete" }, 400); }
  const id = String(b?.id || "").slice(0, 64);
  if (!/^[0-9a-f-]{36}$/.test(id)) return json({ erreur: "parametres" }, 400);
  const { data: p } = await sb.from("profils").select("id, linkedin_url, linkedin_url_lu, linkedin_lu_le, statut_compte").eq("id", id).maybeSingle();
  if (!p || !p.linkedin_url || p.statut_compte === "archivé") return json({ rien: true });
  if (!/^https:\/\/(([a-z]+\.)?linkedin\.com\/in\/|lnkd\.in\/)/i.test(p.linkedin_url)) { await sb.from("profils").update({ linkedin_etat: "lien non lisible" }).eq("id", id); return json({ rien: true }); }
  const recent = p.linkedin_lu_le && Date.now() - Date.parse(p.linkedin_lu_le) < 864e5;
  if (recent && p.linkedin_url_lu === p.linkedin_url) return json({ deja: true });
  await sb.from("profils").update({ linkedin_etat: "en cours" }).eq("id", id);
  // La lecture prend 5 à 30 s : on répond tout de suite et on continue en arrière-plan
  // @ts-ignore EdgeRuntime existe dans Supabase Edge Functions
  EdgeRuntime.waitUntil(lire(id, p.linkedin_url));
  return json({ lancee: true }, 202);
});
