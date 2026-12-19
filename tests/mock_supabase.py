import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
"""Faux serveur Supabase pour tester les pages en local (Playwright)."""
import json, re, time, uuid
from urllib.parse import urlparse, parse_qs, unquote

LOGS = json.load(open(_os.path.join(_T, "mock_logements.json")))
UID = "11111111-1111-1111-1111-111111111111"
CAMPUS_ID = "79331571-d9d7-481e-b546-a3475c2e2bc6"

def jwt():
    import base64
    h = base64.urlsafe_b64encode(b'{"alg":"HS256","typ":"JWT"}').decode().rstrip("=")
    p = base64.urlsafe_b64encode(json.dumps({"sub": UID, "role": "authenticated", "exp": int(time.time()) + 3600}).encode()).decode().rstrip("=")
    return h + "." + p + ".sig"

# Droits par colonne de la vraie base (à resynchroniser après chaque migration qui ajoute une colonne) — relevé du 01/12
PROFILS_MODIFIABLES = set("prenom,nom,telephone,ecole,programme,statut_recherche,ameliorations,budget_max,surface_min,meuble,quartiers,date_entree,duree,garantie,premiere_location,dossier_lien,metier_vise,linkedin_url,objectif,etape,statut_compte,campus_id,visale_visa,motif,annee_actuelle,zone_type,zone_label,zone_lat,zone_lon,zone_rayon_km,stage_lieu,stage_lat,stage_lon,stage_entreprise,stage_debut,rappel_hebdo,parcours_a_faire,parcours_a_faire_le,parcours_choix,explorer_plan,metier_autre,programme_type,annee_etude,majeure,connu_par,parrain_email,parrain_ref,mails_ok,suivi_statut,suivi_raison,suivi_par_hive,relance_le,est_test,linkedin_vu_le".split(","))
CANDIDATURES_INSERABLES = {"logement_id", "type", "disponibilites", "message"}
PROPOSITIONS_INSERABLES = {"user_id", "logement_id", "note"}
REFUS = json.dumps({"code": "42501", "details": None, "hint": None, "message": "permission denied for table profils"})

class DB:
    def __init__(self, statut="validé", etape="en attente", admin=False, logged=True):
        self.admin = admin
        self.profil = {"id": UID, "email": "camille@exemple.fr", "prenom": "Camille", "nom": "Test", "telephone": None, "ecole": "KEDGE Marseille", "programme": "M1 PGE Finance",
            "statut_recherche": "je recherche", "ameliorations": [], "budget_max": 900, "surface_min": 20, "meuble": "oui", "quartiers": None, "date_entree": "2027-01-05",
            "duree": "1 an", "garantie": "Visale", "premiere_location": True, "dossier_lien": None, "metier_vise": "M&A", "linkedin_url": "https://www.linkedin.com/in/test",
            "objectif": None, "etape": etape, "statut_compte": statut, "created_at": "2026-11-29T10:00:00Z",
            "campus_id": CAMPUS_ID, "visale_visa": None, "suppression_demandee_le": None, "valide_le": None, "parrain_code": "abc12345", "mails_ok": True}
        self.campus = [{"id": CAMPUS_ID, "nom": "KEDGE Business School · Marseille Luminy", "lieu": "Luminy", "lat": 43.23123, "lon": 5.44410, "statut": "validé",
            "autour": [{"icone": "bus", "titre": "Bus vers le campus", "texte": "Lignes B1, 21 Jet et 24"}, {"icone": "book", "titre": "Bibliothèque", "texte": "BU à 300 m"}], "propose_par": None, "created_at": "2026-11-30T09:00:00Z"}]
        self.offres = []
        self.interets = []
        self.sortants = []
        self.cands = []
        self.elements = []
        self.signaux = []
        self.props = [{"id": "p1", "user_id": UID, "logement_id": "tnl-87474486", "note": "Dans ton budget, à 3 min d'une bibliothèque", "reponse": None, "created_at": "2026-11-29T10:00:00Z"}]
        self.requests = []
        self.logged = logged

    def session(self):
        return {"access_token": jwt(), "refresh_token": "r", "token_type": "bearer", "expires_in": 3600, "expires_at": int(time.time()) + 3600,
                "user": {"id": UID, "aud": "authenticated", "role": "authenticated", "email": self.profil["email"]}}

    async def handle(self, route):
        req = route.request
        u = urlparse(req.url)
        path = u.path
        q = parse_qs(u.query)
        body = req.post_data
        self.requests.append((req.method, path, u.query, body))
        accept = req.headers.get("accept", "")
        single = "vnd.pgrst.object" in accept
        def ok(data, status=200):
            return route.fulfill(status=status, content_type="application/json", body=json.dumps(data))
        if path.startswith("/auth/v1/signup") or path.startswith("/auth/v1/token"):
            self.logged = True
            s = self.session(); return await ok(s)
        if path.startswith("/auth/v1/logout"):
            self.logged = False; return await route.fulfill(status=204, body="")
        if path.startswith("/auth/v1/user"):
            return await ok(self.session()["user"])
        if path == "/rest/v1/rpc/logements_apercu":
            import math
            cp = next((c for c in self.campus if c["id"] == self.profil.get("campus_id")), None)
            def km(l): return 111.2 * math.sqrt((l["lat"] - cp["lat"]) ** 2 + (math.cos(math.radians(cp["lat"])) * (l["lon"] - cp["lon"])) ** 2)
            proches = [l for l in LOGS if l["vitrine"] and cp and cp.get("lat") is not None and l.get("lat") is not None and km(l) <= 60]
            rows = [dict({k: l[k] for k in ("id", "type", "surface", "prix", "dispo_le", "dispo_txt", "arrondissement", "meuble")}, photo=(l.get("photos") or [None])[0]) for l in proches]
            return await ok(sorted(rows, key=lambda x: x["prix"])[:3])
        if path == "/rest/v1/rpc/logements_visiteur":
            pub = [l for l in LOGS if l.get("publie", True)]
            lis = sorted([l for l in pub if l["vitrine"] and l.get("photos")], key=lambda x: (x["prix"], x["id"]))[:3]
            rows = [dict({k: l[k] for k in ("type", "surface", "prix", "dispo_le", "dispo_txt", "meuble")}, lisible=True, photo=l["photos"][0]) for l in lis]
            pris = {r["photo"] for r in rows}; autres = {}
            for l in pub:
                for i, u in enumerate(l.get("photos") or []):
                    if u and u not in pris: autres[u] = min(autres.get(u, 10 ** 9), (i + 1) * 1000 + l["prix"])
            rows += [dict(lisible=False, type=None, surface=None, prix=None, dispo_le=None, dispo_txt=None, meuble=None, photo=u) for u in sorted(autres, key=autres.get)[:7]]
            return await ok(rows)
        if path == "/functions/v1/itineraire":
            if req.method == "OPTIONS": return await route.fulfill(status=200, headers={"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*"}, body="ok")
            if getattr(self, "ors", True) is False:
                return await route.fulfill(status=503, content_type="application/json", headers={"Access-Control-Allow-Origin": "*"}, body=json.dumps({"erreur": "cle_absente"}))
            d = json.loads(body or "{}"); self.ors_appels = getattr(self, "ors_appels", 0) + 1
            dur = {"foot-walking": 1320, "cycling-regular": 1560, "driving-car": 1200}[d["profil"]]
            return await route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin": "*"},
                body=json.dumps({"duree": dur, "distance": 9800, "geometrie": {"type": "LineString", "coordinates": [d["depart"], d["arrivee"]]}, "source": "openrouteservice"}))
        if path == "/rest/v1/rpc/parrain_apercu":
            return await ok([{"prenom": "Loïc", "email_masque": "l•••@gmail.com"}])
        if path == "/rest/v1/rpc/mes_filleuls":
            return await ok([{"inscrits": 2, "loges": 1}])
        if path == "/rest/v1/rpc/est_admin":
            return await ok(self.admin)
        m = re.match(r"/rest/v1/(\w+)", path)
        table = m.group(1) if m else ""
        if req.method == "GET":
            if table == "campus":
                rows = self.campus if self.admin else [c for c in self.campus if c["statut"] == "validé" or c.get("propose_par") == UID]
                if "id" in q:
                    cid = q["id"][0].replace("eq.", ""); rows = [c for c in rows if c["id"] == cid]
                    return await ok(rows[0] if rows else None) if single else await ok(rows)
                return await ok(rows)
            if table == "reglages":
                return await ok([{"cle": "recherche_tot_jours", "nombre": 90}, {"cle": "recherche_rouge_jours", "nombre": 45}])
            if table == "logements_proposes":
                return await ok(self.offres if self.admin else [o for o in self.offres if o.get("user_id") == UID])
            if table == "interets":
                return await ok(self.interets if self.admin else [])
            if table == "clics_liens":
                return await ok(self.sortants if self.admin else [])
            if table == "parcours_elements":
                rows = list(self.elements)
                if "user_id" in q: rows = [e for e in rows if e.get("user_id", UID) == q["user_id"][0].replace("eq.", "")]
                return await ok(rows)
            if table == "signalements":
                rows = self.signaux
                if "type" in q: rows = [x for x in rows if x["type"] == q["type"][0].replace("eq.", "")]
                return await ok(rows)
            if table == "profils":
                rows = [self.profil] if not self.admin else [self.profil]
                return await ok(rows[0] if single else rows)
            if table == "logements":
                rows = LOGS if self.profil["statut_compte"] == "validé" or self.admin else []
                if "id" in q:
                    lid = q["id"][0].replace("eq.", "")
                    rows = [l for l in rows if l["id"] == lid]
                    return await ok(rows[0] if rows else None) if single else await ok(rows)
                return await ok(rows)
            if table == "propositions":
                rows = self.props
                if "logement_id" in q:
                    lid = q["logement_id"][0].replace("eq.", "")
                    rows = [p for p in rows if p["logement_id"] == lid]
                    return await ok(rows[0] if rows else None) if single else await ok(rows)
                if "reponse" in q:
                    rows = [p for p in rows if p["reponse"] is None]
                return await ok([dict(p, profils={"prenom": "Camille", "nom": "Test"}, logements={"titre": "T1 bis"}) for p in rows])
            if table == "candidatures":
                rows = self.cands
                if "logement_id" in q:
                    lid = q["logement_id"][0].replace("eq.", "")
                    rows = [c for c in rows if c["logement_id"] == lid]
                out = []
                for c in rows:
                    l = next((x for x in LOGS if x["id"] == c["logement_id"]), {})
                    out.append(dict(c, logements={"id": l.get("id"), "titre": l.get("titre"), "arrondissement": l.get("arrondissement"), "prix": l.get("prix"), "agence": l.get("agence")},
                                    profils={"prenom": "Camille", "nom": "Test", "email": "camille@exemple.fr", "telephone": None, "dossier_lien": None}))
                return await ok(out)
        if req.method == "DELETE" and table == "parcours_elements":
            eid = q["id"][0].replace("eq.", "")
            self.elements = [e for e in self.elements if e["id"] != eid]
            return await route.fulfill(status=204, body="")
        if req.method == "PATCH":
            data = json.loads(body or "{}")
            if table == "parcours_elements":
                eid = q["id"][0].replace("eq.", "")
                for e in self.elements:
                    if e["id"] == eid: e.update(data)
                return await route.fulfill(status=204, body="")
            if table == "signalements":
                sid = q["id"][0].replace("eq.", "")
                for x in self.signaux:
                    if x["id"] == sid: x.update(data)
                return await route.fulfill(status=204, body="")
            if table == "profils":
                interdits = set(data) - PROFILS_MODIFIABLES
                if interdits:
                    self.refus = getattr(self, "refus", []) + [sorted(interdits)]
                    return await route.fulfill(status=401, content_type="application/json", body=REFUS)
                if data.get("statut_compte") == "archivé": data["suppression_demandee_le"] = "2026-11-30T10:00:00Z"
                self.profil.update(data)
                if single: return await ok({"id": self.profil["id"], "prenom": self.profil["prenom"], "nom": self.profil["nom"], "email": self.profil["email"]})
                return await route.fulfill(status=204, body="")
            if table == "propositions":
                pid = q["id"][0].replace("eq.", "")
                for p in self.props:
                    if p["id"] == pid:
                        p.update(data)
                        if data.get("reponse") == "oui":
                            self.cands.append({"id": str(uuid.uuid4()), "logement_id": p["logement_id"], "type": "candidature", "statut": "envoyée", "created_at": "2026-11-29T11:00:00Z"})
                return await route.fulfill(status=204, body="")
            if table == "candidatures":
                return await route.fulfill(status=204, body="")
            if table == "campus":
                cid = q["id"][0].replace("eq.", "")
                for c in self.campus:
                    if c["id"] == cid: c.update(data)
                return await route.fulfill(status=204, body="")
            if table == "logements_proposes":
                oid = q["id"][0].replace("eq.", "")
                for o in self.offres:
                    if o["id"] == oid: o.update(data)
                return await route.fulfill(status=204, body="")
        if req.method == "POST":
            data = json.loads(body or "{}")
            if table == "candidatures" and set(data) - CANDIDATURES_INSERABLES:
                self.refus = getattr(self, "refus", []) + [sorted(set(data) - CANDIDATURES_INSERABLES)]
                return await route.fulfill(status=401, content_type="application/json", body=REFUS.replace("profils", "candidatures"))
            if table == "propositions" and set(data) - PROPOSITIONS_INSERABLES:
                self.refus = getattr(self, "refus", []) + [sorted(set(data) - PROPOSITIONS_INSERABLES)]
                return await route.fulfill(status=401, content_type="application/json", body=REFUS.replace("profils", "propositions"))
            if table == "candidatures":
                self.cands.append(dict(data, id=str(uuid.uuid4()), statut="envoyée", created_at="2026-11-29T11:00:00Z")); return await route.fulfill(status=201, body="")
            if table == "propositions":
                self.props.append(dict(data, id=str(uuid.uuid4()), reponse=None, created_at="2026-11-29T11:00:00Z")); return await route.fulfill(status=201, body="")
            if table == "campus":
                row = dict({"lat": None, "lon": None}, **data, id=str(uuid.uuid4()), autour=None, created_at="2026-11-30T10:00:00Z"); self.campus.append(row)
                return await ok(row if single else [row], 201)
            if table == "logements_proposes":
                self.offres.append(dict(data, id=str(uuid.uuid4()), statut="nouveau", created_at="2026-11-30T10:00:00Z")); return await route.fulfill(status=201, body="")
            if table == "clics_liens":
                self.sortants.append(dict(data)); return await route.fulfill(status=201, body="")
            if table == "interets":
                self.interets.append(dict(data, id=str(uuid.uuid4()))); return await route.fulfill(status=201, body="")
            if table == "parcours_elements":
                row = dict(data, id=str(uuid.uuid4()), user_id=UID, created_at="2026-11-30T15:00:00Z"); self.elements.append(row)
                return await route.fulfill(status=201, content_type="application/json", body=json.dumps(row if single else [row]))
            if table == "signalements":
                self.signaux.append(dict(data, id=str(uuid.uuid4()), user_id=UID, statut="nouveau", created_at="2026-11-30T15:00:00Z")); return await route.fulfill(status=201, body="")
        return await ok({"message": "non géré " + req.method + " " + path}, 404)
