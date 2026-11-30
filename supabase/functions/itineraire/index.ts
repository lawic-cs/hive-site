// Itinéraire entre deux points avec OpenRouteService.
// La clé ORS reste côté serveur (secret ORS_API_KEY de Supabase) : elle n'apparaît jamais dans le site.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const PROFILS = new Set(["foot-walking", "cycling-regular", "driving-car"]);
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { ...CORS, "Content-Type": "application/json" } });
}

// Points acceptés : France métropolitaine et Corse, au format [longitude, latitude]
function pointValide(p: unknown): p is [number, number] {
  return Array.isArray(p) && p.length === 2 && p.every((x) => typeof x === "number" && Number.isFinite(x)) &&
    p[0] > -5.5 && p[0] < 10 && p[1] > 41 && p[1] < 51.5;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ erreur: "methode" }, 405);
  const cle = Deno.env.get("ORS_API_KEY");
  if (!cle) return json({ erreur: "cle_absente" }, 503);

  let corps: { profil?: string; depart?: unknown; arrivee?: unknown };
  try { corps = await req.json(); } catch { return json({ erreur: "requete" }, 400); }
  const { profil, depart, arrivee } = corps || {};
  if (!profil || !PROFILS.has(profil) || !pointValide(depart) || !pointValide(arrivee)) return json({ erreur: "parametres" }, 400);

  // api.openrouteservice.org est remplacé par api.heigit.org/openrouteservice (l'ancienne adresse répond 410).
  const delai = new AbortController();
  const minuteur = setTimeout(() => delai.abort(), 9000);
  let r: Response;
  try {
    r = await fetch(`https://api.heigit.org/openrouteservice/v2/directions/${profil}/geojson`, {
      method: "POST",
      headers: { Authorization: cle, "Content-Type": "application/json", Accept: "application/geo+json" },
      body: JSON.stringify({ coordinates: [depart, arrivee] }),
      signal: delai.signal,
    });
  } catch {
    return json({ erreur: "ors_injoignable" }, 504);
  } finally {
    clearTimeout(minuteur);
  }
  if (!r.ok) return json({ erreur: "ors", statut: r.status }, r.status === 429 ? 429 : 502);
  const g = await r.json();
  const f = g && g.features && g.features[0];
  if (!f) return json({ erreur: "aucun_trajet" }, 404);
  return json({ duree: f.properties.summary.duration, distance: f.properties.summary.distance, geometrie: f.geometry, source: "openrouteservice" });
});
