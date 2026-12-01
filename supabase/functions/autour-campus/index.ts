// « Autour du campus » : transports, bibliothèque, restauration, laverie, courses et santé autour d'un campus,
// calculés à partir d'OpenStreetMap (Overpass) et enregistrés dans public.campus.autour.
// Appelée par la base (déclencheur sur campus) ; ne remplit que les campus placés sur la carte et sans encart,
// donc un appel en trop ne change rien. Le contenu écrit à la main (KEDGE Luminy) n'est jamais remplacé.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { ...CORS, "Content-Type": "application/json" } });
}

type El = { lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string>; d: number; t: Record<string, string> };

async function overpass(q: string) {
  let derniere = "";
  for (const url of OVERPASS) {
    for (const methode of ["GET", "POST"]) {
      try {
        const r = await fetch(methode === "GET" ? url + "?data=" + encodeURIComponent(q) : url, {
          method: methode,
          body: methode === "POST" ? "data=" + encodeURIComponent(q) : undefined,
          headers: {
            "Accept": "application/json, text/plain, */*",
            "User-Agent": "HiveSite/1.0 (+https://lawic-cs.github.io/hive-site/)",
            ...(methode === "POST" ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
          },
          signal: AbortSignal.timeout(30000),
        });
        if (r.ok) return await r.json();
        derniere = methode + " " + url + " " + r.status + " " + (await r.text()).slice(0, 160).replace(/\s+/g, " ");
        console.log("overpass", derniere);
      } catch (e) { derniere = methode + " " + url + " " + String(e); console.log("overpass", derniere); }
    }
  }
  throw new Error(derniere);
}

function metres(d: number) {
  return d >= 1000 ? String(Math.round(d / 100) / 10).replace(".", ",") + " km" : Math.max(10, Math.round(d / 10) * 10) + " m";
}

async function autour(lat: number, lon: number) {
  const q = `[out:json][timeout:25];(
    node(around:900,${lat},${lon})[highway=bus_stop];
    node(around:900,${lat},${lon})[railway=tram_stop];
    node(around:1300,${lat},${lon})[station=subway];
    node(around:1300,${lat},${lon})[railway~"^(station|halt)$"];
    nwr(around:2000,${lat},${lon})[amenity=library];
    nwr(around:600,${lat},${lon})[amenity~"^(cafe|fast_food|restaurant)$"];
    nwr(around:2500,${lat},${lon})[shop=laundry];
    nwr(around:2000,${lat},${lon})[shop~"^(supermarket|convenience)$"];
    nwr(around:2000,${lat},${lon})[amenity=pharmacy];
  );out center tags;`;
  const j = await overpass(q);
  const rad = Math.PI / 180;
  const dist = (e: El) => {
    const la = e.lat ?? e.center?.lat ?? lat, lo = e.lon ?? e.center?.lon ?? lon;
    const dl = (la - lat) * rad, dn = (lo - lon) * rad;
    const h = Math.sin(dl / 2) ** 2 + Math.cos(lat * rad) * Math.cos(la * rad) * Math.sin(dn / 2) ** 2;
    return 2 * 6371000 * Math.asin(Math.sqrt(h));
  };
  const els: El[] = (j.elements || []).map((e: El) => Object.assign(e, { d: dist(e), t: e.tags || {} })).sort((a: El, b: El) => a.d - b.d);
  const f = (p: (e: El) => boolean) => els.filter(p);
  const nom = (e: El) => (e.t.name ? "« " + e.t.name + " » " : "");
  const out: { icone: string; titre: string; texte: string }[] = [];

  const metro = f((e) => e.t.station === "subway");
  const tram = f((e) => e.t.railway === "tram_stop");
  const gare = f((e) => /^(station|halt)$/.test(e.t.railway || "") && e.t.station !== "subway" && e.t.subway !== "yes" && e.t.station !== "light_rail");
  const bus = f((e) => e.t.highway === "bus_stop");
  const tr: string[] = [];
  if (metro[0]) tr.push("métro " + nom(metro[0]) + "à " + metres(metro[0].d));
  if (tram[0]) tr.push("tram " + nom(tram[0]) + "à " + metres(tram[0].d));
  if (gare[0]) tr.push("gare " + nom(gare[0]) + "à " + metres(gare[0].d));
  if (bus[0]) {
    const arrets = new Set(bus.filter((b) => b.t.name).map((b) => b.t.name));
    tr.push("bus : arrêt " + nom(bus[0]) + "à " + metres(bus[0].d) + (arrets.size > 1 ? " (" + arrets.size + " arrêts à moins de 900 m)" : ""));
  }
  if (tr.length) out.push({ icone: "bus", titre: "Transports", texte: tr.join(" · ").replace(/^./, (c) => c.toUpperCase()) });

  const bib = f((e) => e.t.amenity === "library");
  if (bib[0]) out.push({ icone: "book", titre: "Bibliothèque", texte: (bib[0].t.name || "Une bibliothèque") + " à " + metres(bib[0].d) });

  const resto = f((e) => /^(cafe|fast_food|restaurant)$/.test(e.t.amenity || ""));
  if (resto.length) {
    const p = resto.find((e) => e.t.name);
    out.push({ icone: "food", titre: "Se restaurer", texte: resto.length + (resto.length > 1 ? " cafés et restaurants" : " café ou restaurant") + " à moins de 600 m" + (p ? ", le plus proche : " + p.t.name + " à " + metres(p.d) : "") });
  }

  const lav = f((e) => e.t.shop === "laundry");
  if (lav[0]) out.push({ icone: "wash", titre: "Laverie", texte: (lav[0].t.name ? lav[0].t.name + " à " : "À ") + metres(lav[0].d) + (lav[0].t.name ? "" : " du campus") });

  const courses = f((e) => /^(supermarket|convenience)$/.test(e.t.shop || "") && !!e.t.name);
  if (courses[0]) {
    const c2 = courses.find((c) => c.t.name !== courses[0].t.name);
    out.push({ icone: "cart", titre: "Courses", texte: courses[0].t.name + " à " + metres(courses[0].d) + (c2 ? ", " + c2.t.name + " à " + metres(c2.d) : "") });
  }

  const ph = f((e) => e.t.amenity === "pharmacy");
  if (ph[0]) out.push({ icone: "cross", titre: "Santé", texte: "Pharmacie la plus proche à " + metres(ph[0].d) + (ph.length > 1 ? ", " + ph.length + " pharmacies à moins de 2 km" : "") });
  return out;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ erreur: "methode" }, 405);
  let corps: { campus_id?: string; limite?: number } = {};
  try { corps = await req.json(); } catch { corps = {}; }
  let q = sb.from("campus").select("id, nom, lat, lon").is("autour", null).not("lat", "is", null).not("lon", "is", null);
  q = corps.campus_id ? q.eq("id", String(corps.campus_id)) : q.order("nom").limit(Math.min(Math.max(Number(corps.limite) || 6, 1), 10));
  const { data, error } = await q;
  if (error) return json({ erreur: error.message }, 500);
  const faits: unknown[] = [];
  for (const c of data || []) {
    try {
      const a = await autour(Number(c.lat), Number(c.lon));
      if (a.length) {
        const u = await sb.from("campus").update({ autour: a }).eq("id", c.id).is("autour", null);
        faits.push({ nom: c.nom, blocs: a.length, erreur: u.error ? u.error.message : undefined });
      } else faits.push({ nom: c.nom, blocs: 0 });
    } catch (e) {
      faits.push({ nom: c.nom, erreur: String(e) });
    }
    await new Promise((r) => setTimeout(r, 1500));
  }
  return json({ faits });
});
