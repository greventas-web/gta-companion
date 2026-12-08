#!/usr/bin/env python3
"""
Build public/maps/layer-pins.json for the Leonida map.

Inputs (downloaded, not committed):
  --places     GTA6Help "every place" dataset (places.json), gtadb metre frame
  --fb         Open GTA 6 Map locations.json (names only; map units)
Positions come from the places dataset. The second dataset supplies names for
generic rows (knife flights, base jumps, bridges, stunt jumps) via a one-to-one
nearest match, and the rare-animal sightings (converted with a fitted affine).
Only text we write ourselves is stored. See docs/map-sources.md for credit.
"""
import argparse, json, re, sys, unicodedata
import numpy as np
from scipy.optimize import linear_sum_assignment as lsa

ap = argparse.ArgumentParser()
ap.add_argument("--places", required=True)
ap.add_argument("--fb", required=True)
ap.add_argument("--out", required=True)
args = ap.parse_args()

P = json.load(open(args.places))["items"]
FB = json.load(open(args.fb))

LAYERS = {
    # stunts
    "stunt-jumps": ["stunt-jumps"],
    "under-bridges": ["under-the-bridge"],
    "knife-flights": ["knife-flights"],
    "base-jumps": ["base-jumps"],
    # collectibles
    "cards": [c for c in sorted({p["category"] for p in P}) if c.startswith("cards-")],
    "flamingos": ["cocaine-flamingos"],
    "street-art": ["ahol-street-art"],
    "murals": ["murals"],
    "waink": ["waink-scans"],
    "meteorites": ["meteorites"],
    "doubloons": ["doubloons"],
    "magazines": ["reading", "style-magazines", "tattoo-magazines"],
    "watches": ["luxury-watches"],
    "treasures": ["kenton-treasures"],
    "underwater": ["underwater"],
    # crime
    "safes": ["safes"],
    "gang-ops": ["illegal-operations", "criminal-compounds"],
    # vehicles
    "standouts": ["standout-vehicles"],
    "car-meets": ["car-meets"],
    # animals
    "rare-animals": ["rare-animals"],
    # activities
    "hoops": ["basketball"],
    "drone-races": ["drone-races"],
    "fishing": ["fishing"],
    "ranges": ["shooting-ranges"],
    "meditation": ["meditations"],
    "races": ["races", "race-challenges"],
    "leisure": ["arcade", "pool", "mini-golf", "golf", "gyms"],
    # shops and services
    "gun-stores": ["gun-stores"],
    "pawn-shops": ["pawn-shops"],
    "jewelry": ["jewelry-stores"],
    "convenience": ["convenience-stores", "gas-stations"],
    "clothing": ["casual-street", "footwear", "sportswear", "formal", "thrift", "souvenir-swimwear"],
    "barbers": ["barbers", "tattoos"],
    "car-services": ["pay-n-spray", "mod-shops", "garages", "car-washes"],
    "food-drink": ["street-food", "cafes", "fast-food", "bars-clubs"],
}

# Rows that hint at late-story content stay off the map (no spoilers past Chapter 3).
SPOILER = re.compile(r"final chapter|unlocked in the final", re.I)

def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48] or "pin"

def hexid(p):
    m = re.search(r"-([0-9a-f]{8})$", p.get("pageUrl") or "")
    return m.group(1) if m else None

# ---------- affine fb -> gtadb metres (fitted on shared collectible sets) ----------
fbk = lambda k: [x for x in FB if x["kind"] == k]
M = np.array([[32, 0, -16384], [0, -32, 16384]], float)
pairs = {"knife": "knife-flights", "bridge": "under-the-bridge", "stunt": "stunt-jumps",
         "flamingo": "cocaine-flamingos", "hoop": "basketball", "waink": "waink-scans", "streetart": "ahol-street-art"}
sets = []
for k, c in pairs.items():
    a = np.array([[x["x"], x["y"]] for x in fbk(k)])
    b = np.array([[p["x"], p["y"]] for p in P if p["category"] == c])
    sets.append((a, b))
for _ in range(6):
    A, B = [], []
    for a, b in sets:
        t = a @ M[:, :2].T + M[:, 2]
        D = np.sqrt(((t[:, None, :] - b[None, :, :]) ** 2).sum(2))
        r, c = lsa(D)
        keep = D[r, c] < 150
        A.append(a[r[keep]]); B.append(b[c[keep]])
    A = np.vstack(A); B = np.vstack(B)
    X = np.c_[A, np.ones(len(A))]
    M = np.linalg.lstsq(X, B, rcond=None)[0].T
def conv(x, y):
    return float(M[0, 0] * x + M[0, 1] * y + M[0, 2]), float(M[1, 0] * x + M[1, 1] * y + M[1, 2])

# ---------- name matching for generic rows ----------
def name_match(cat, kind, max_d=60):
    """One-to-one match of places rows to named fb rows. Returns ({row key: fb name}, distances).

    Pass 1 keeps only clear matches (the fb row is closer to its place than to any other).
    Pass 2 matches what is left over, one to one, within 120 m. Leftovers are few and sit in
    different clusters, so the pairing is unambiguous.
    """
    rows = [p for p in P if p["category"] == cat]
    fb = fbk(kind)
    a = np.array([conv(x["x"], x["y"]) for x in fb])
    b = np.array([[p["x"], p["y"]] for p in rows])
    D = np.sqrt(((a[:, None, :] - b[None, :, :]) ** 2).sum(2))
    r, c = lsa(D)
    out, dists = {}, []
    used_fb, used_row = set(), set()
    for i, j in zip(r, c):
        if D[i, j] > max_d:
            continue
        others = np.delete(D[i], j)
        if len(others) and others.min() < D[i, j] + 12:
            continue
        out[rows[j]["key"]] = fb[i]["name"]
        dists.append(D[i, j]); used_fb.add(i); used_row.add(j)
    left_fb = [i for i in range(len(fb)) if i not in used_fb]
    left_rows = [j for j in range(len(rows)) if j not in used_row]
    if left_fb and left_rows:
        sub = D[np.ix_(left_fb, left_rows)]
        rr, cc = lsa(sub)
        for ri, ci in zip(rr, cc):
            if sub[ri, ci] <= 120 and cat in ("knife-flights", "base-jumps"):
                out[rows[left_rows[ci]]["key"]] = fb[left_fb[ri]]["name"]
                dists.append(sub[ri, ci])
    return out, dists

def clean_fb(name):
    n = name.strip()
    n = re.sub(r"^Under the Bridge:\s*", "", n)
    n = re.sub(r"\s*(Knife Flights?|Base Jump|Stunt Jump)\s*$", "", n, flags=re.I)
    n = re.sub(r"^Stun[s]?t Jump\s+", "", n)
    n = re.sub(r"^Knife Flight:\s*", "", n)
    n = n.replace("Condominums", "Condominiums")
    return re.sub(r"\s+", " ", n).strip()

named = {}
report = {}
for cat, kind in [("knife-flights", "knife"), ("base-jumps", "basejump"), ("under-the-bridge", "bridge"), ("stunt-jumps", "stunt")]:
    named[cat], d = name_match(cat, kind)
    report[cat] = {"rows": sum(1 for p in P if p["category"] == cat), "named": len(named[cat]),
                   "median_residual_m": round(float(np.median(d)), 1) if d else None}

out_pins = []
used = set()
skipped = {}

def add(layer, key, x, y, title, note=""):
    pid = f"layer:{layer}:{key}"
    n = 2
    base = pid
    while pid in used:
        pid = f"{base}-{n}"; n += 1
    used.add(pid)
    out_pins.append([layer, pid.split(":", 2)[2], int(round(x)), int(round(y)), title, note])

def region(p):
    near = (p.get("near") or p.get("area") or "").strip()
    return near

for layer, cats in LAYERS.items():
    rows = [p for p in P if p["category"] in cats]
    if layer == "gang-ops":
        keep = []
        for p in rows:
            blob = f'{p["name"]} {p.get("note") or ""}'
            if SPOILER.search(blob):
                skipped.setdefault("gang-ops", []).append(p["name"])
                continue
            keep.append(p)
        rows = keep
    if layer == "standouts":
        # The Gunrunner Kamacho has its own exact pin in the curated list.
        rows = [p for p in rows if "gunrunner kamacho" not in p["name"].lower()]
    if layer == "races":
        rows = [p for p in rows if not p["name"].lower().startswith("animal crackers")]
    rows.sort(key=lambda p: (p["category"], -p["y"], p["x"]))
    counters = {}
    for p in rows:
        name = (p["name"] or "").strip()
        near = region(p)
        if layer in ("knife-flights", "base-jumps", "under-bridges", "stunt-jumps"):
            nm = named.get(p["category"], {}).get(p["key"])
            if nm:
                title = clean_fb(nm)
                key = slug(title)
                add(layer, key, p["x"], p["y"], title, near)
            else:
                kk = (layer, near)
                counters[kk] = counters.get(kk, 0) + 1
                item = {"knife-flights": "Knife flight", "base-jumps": "Base jump", "under-bridges": "Under the bridge", "stunt-jumps": "Stunt jump"}[layer]
                add(layer, f'{slug(near or "leonida")}-{counters[kk]}', p["x"], p["y"], f"{item} {counters[kk]}, {near}" if near else f"{item} {counters[kk]}", near)
            continue
        generic = re.fullmatch(r"(Safe|Meteorite Fragment|Cocaine Flamingo|Doubloons|Basketball hoops|.*?:?\s*Safe)", name, re.I)
        h = hexid(p)
        key = h or slug(f'{name}-{p["x"]}-{p["y"]}')
        if layer == "gang-ops":
            title = re.sub(r"^.*?:\s*", "", name) if ":" in name else name
            note = near
            gang = name.split(":")[0].strip() if ":" in name else ""
            add(layer, slug(title), p["x"], p["y"], title, (gang + "|" + near) if gang else "|" + near)
            continue
        if layer == "cards":
            add(layer, key, p["x"], p["y"], name, p["categoryName"].replace("Collectible cards: ", "") + "|" + near)
            continue
        if not name or generic:
            base_name = {"safes": "Safe", "meteorites": "Meteorite fragment", "flamingos": "Cocaine flamingo",
                         "doubloons": "Doubloons", "hoops": "Basketball hoops"}.get(layer, name or "Spot")
            add(layer, key, p["x"], p["y"], f"{base_name}, {near}" if near else base_name, near)
        else:
            add(layer, key, p["x"], p["y"], name, near)

# Carrier warehouse etc. stay in gang-ops. Rare animals from the second dataset (approximate).
KEEP_ANIMAL = re.compile(r"(albino|unique|piebald|mosaic|axanthic|silver coyote|black panther|black bobcat|raccoon|otter|owl)", re.I)
DROP_ANIMAL = re.compile(r"(mutant|mutated|karkinos|tiger|gang|hunting spot|legendary|tranq|den\))", re.I)
have = [(p[2], p[3]) for p in out_pins if p[0] == "rare-animals"]
for x in fbk("hunting"):
    nm = x["name"].strip()
    if DROP_ANIMAL.search(nm) or not KEEP_ANIMAL.search(nm):
        continue
    gx, gy = conv(x["x"], x["y"])
    if any(abs(gx - hx) < 100 and abs(gy - hy) < 100 for hx, hy in have):
        continue
    have.append((gx, gy))
    add("rare-animals", slug(nm + "-" + str(int(gx)) + "-" + str(int(gy))), gx, gy, nm, "approx")

# sanity: drop pins outside the island box
box = (-10600, 3300, -9300, 10500)
final = [p for p in out_pins if box[0] <= p[2] <= box[1] and box[2] <= p[3] <= box[3]]
dropped = len(out_pins) - len(final)
counts = {}
for p in final:
    counts[p[0]] = counts.get(p[0], 0) + 1
json.dump({
    "version": 1,
    "generated": "2026-12-08",
    "pins": final,
}, open(args.out, "w"), separators=(",", ":"), ensure_ascii=False)
json.dump({"counts": counts, "total": len(final), "outside_box_dropped": dropped, "named_match": report,
           "skipped": skipped, "fit_matrix": M.tolist()}, sys.stderr, indent=1)
