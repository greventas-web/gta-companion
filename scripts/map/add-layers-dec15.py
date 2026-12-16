#!/usr/bin/env python3
"""
Append the December 15 layers to public/maps/layer-pins.json.

Inputs (downloaded, not committed):
  --places  GTA6Help "every place" dataset (places.json), gtadb metre frame (CC BY 4.0)
  --fb      Open GTA 6 Map locations.json (CC BY 4.0), map units
  --m       fb -> gtadb metre affine (M.npy), the one fitted in build-layer-pins.py
Only names, areas and coordinates are used. Descriptions are written by us in layers.ts.
Safe to re-run: rows of the layers handled here are removed first.
"""
import argparse, json, re, sys, unicodedata
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("--places", required=True)
ap.add_argument("--fb", required=True)
ap.add_argument("--m", required=True)
ap.add_argument("--pins", required=True)
ap.add_argument("--curated", default="src/data/map/locations.json")
args = ap.parse_args()

P = json.load(open(args.places))["items"]
FB = json.load(open(args.fb))
M = np.load(args.m)
data = json.load(open(args.pins))

NEW = ["hunting", "smash-grabs", "fences", "hideouts", "random-events", "atms", "transport", "emergency", "electronics"]
APPEND_TO = {"eggs", "convenience"}
BOX = (-10600, 3300, -9300, 10500)

def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48] or "pin"

def conv(x, y):
    return float(M[0, 0] * x + M[0, 1] * y + M[0, 2]), float(M[1, 0] * x + M[1, 1] * y + M[1, 2])

ref = [(p["x"], p["y"], (p.get("near") or p.get("area") or "").strip()) for p in P if (p.get("near") or p.get("area"))]
RA = np.array([[r[0], r[1]] for r in ref])
def area_of(x, y):
    d = ((RA - [x, y]) ** 2).sum(1)
    return ref[int(d.argmin())][2]

fbk = lambda k: [x for x in FB if x["kind"] == k]

def norm(s):
    s = unicodedata.normalize("NFKD", s.replace("\u2019", "'")).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", s).strip()

PL_BY = {}
for p in P:
    PL_BY.setdefault(norm(p["name"] or ""), []).append(p)
CUR = {}
try:
    for c in json.load(open(args.curated)):
        pos = c.get("position") or {}
        if "x" in pos:
            CUR.setdefault(norm(c["name"]), []).append((pos["x"], pos["y"]))
except Exception:
    pass

def snap(name, x, y, use_curated=False, r_places=300, r_cur=500):
    n = norm(name)
    if use_curated and n in CUR:
        a, b = min(CUR[n], key=lambda c: (c[0] - x) ** 2 + (c[1] - y) ** 2)
        if (a - x) ** 2 + (b - y) ** 2 < r_cur ** 2:
            return a, b
    rows = [p for p in PL_BY.get(n, []) if (p["x"] - x) ** 2 + (p["y"] - y) ** 2 < r_places ** 2]
    if rows:
        q = min(rows, key=lambda p: (p["x"] - x) ** 2 + (p["y"] - y) ** 2)
        return q["x"], q["y"]
    return x, y
pl = lambda *cats: [p for p in P if p["category"] in cats]

data["pins"] = [p for p in data["pins"] if p[0] not in NEW and not (p[0] in APPEND_TO and p[1].startswith("d15-"))]

used = {(p[0], p[1]) for p in data["pins"]}
added = {}
def add(layer, key, x, y, title, note=""):
    if not (BOX[0] <= x <= BOX[1] and BOX[2] <= y <= BOX[3]):
        return False
    key = "d15-" + key
    base, n = key, 2
    while (layer, key) in used:
        key = f"{base}-{n}"; n += 1
    used.add((layer, key))
    data["pins"].append([layer, key, int(round(x)), int(round(y)), title, note])
    added[layer] = added.get(layer, 0) + 1
    return True

def near_any(x, y, pts, r):
    return any((x - a) ** 2 + (y - b) ** 2 < r * r for a, b in pts)

def clean(n):
    return re.sub(r"\s+", " ", n.replace("’", "'")).strip()

for r in fbk("hunting"):
    if re.search(r"hunting spot", r["name"], re.I):
        x, y = conv(r["x"], r["y"])
        t = clean(r["name"])
        add("hunting", slug(t), x, y, t, area_of(x, y))

for layer, kind in (("smash-grabs", "smash"), ("fences", "fence"), ("hideouts", "safehouse")):
    for r in fbk(kind):
        x, y = conv(r["x"], r["y"])
        t = clean(r["name"])
        x, y = snap(t, x, y, use_curated=(layer == "hideouts"))
        add(layer, slug(t), x, y, t, area_of(x, y))

for p in pl("random-events"):
    t = clean(p["name"] or "Random event")
    add("random-events", slug(f'{t}-{p["x"]}-{p["y"]}'), p["x"], p["y"], t, (p.get("near") or p.get("area") or "").strip())
for p in pl("atms"):
    near = (p.get("near") or p.get("area") or "").strip()
    add("atms", slug(f'atm-{p["x"]}-{p["y"]}'), p["x"], p["y"], f"ATM, {near}" if near else "ATM", near)

hub = []
def hub_title(p):
    n = clean(p["name"] or "")
    near = (p.get("near") or p.get("area") or "").strip()
    c = p["category"]
    if c == "train-stations": return f"{n} station"
    if c == "ferry-terminals": return f"{n} ferry terminal"
    if c == "airports": return f"{n}, {near}" if n.lower() == "airfield" and near else n
    if c == "marinas": return f"{n}, {near}" if n.lower() == "marina" and near else n
    return n
for p in pl("train-stations", "ferry-terminals", "airports", "marinas"):
    t = hub_title(p)
    if add("transport", slug(f'{t}-{p["x"]}-{p["y"]}'), p["x"], p["y"], t, (p.get("near") or p.get("area") or "").strip()):
        hub.append((p["x"], p["y"]))
for r in fbk("transport"):
    if not re.search(r"metro|station|ferry|terminal|helipad", r["name"], re.I) or re.search(r"bus", r["name"], re.I):
        continue
    x, y = conv(r["x"], r["y"])
    if near_any(x, y, hub, 150):
        continue
    t = clean(r["name"])
    if any((q["x"] - x) ** 2 + (q["y"] - y) ** 2 < 400 ** 2 for q in PL_BY.get(norm(t), [])):
        continue
    x, y = snap(t, x, y)
    if add("transport", slug(f"{t}-{int(x)}-{int(y)}"), x, y, t, area_of(x, y)):
        hub.append((x, y))

emerg = []
for p in pl("public-services"):
    n = clean(p["name"])
    if n.lower() in ("main gate",) or re.search(r"prison|penitentiary", n, re.I):
        continue
    if add("emergency", slug(f'{n}-{p["x"]}-{p["y"]}'), p["x"], p["y"], n, (p.get("near") or p.get("area") or "").strip()):
        emerg.append((p["x"], p["y"]))
for r in fbk("civic"):
    if re.search(r"prison|penitentiary", r["name"], re.I):
        continue
    x, y = conv(r["x"], r["y"])
    if near_any(x, y, emerg, 150):
        continue
    t = clean(r["name"])
    x, y = snap(t, x, y)
    if add("emergency", slug(f"{t}-{int(x)}-{int(y)}"), x, y, t, area_of(x, y)):
        emerg.append((x, y))

for p in pl("electronics"):
    add("electronics", slug(f'{p["name"]}-{p["x"]}-{p["y"]}'), p["x"], p["y"], clean(p["name"]), (p.get("near") or p.get("area") or "").strip())
have_conv = [(p[2], p[3]) for p in data["pins"] if p[0] == "convenience"]
for p in pl("liquor-stores"):
    if not near_any(p["x"], p["y"], have_conv, 40):
        add("convenience", slug(f'{p["name"]}-{p["x"]}-{p["y"]}'), p["x"], p["y"], clean(p["name"]), (p.get("near") or p.get("area") or "").strip())
have_eggs = [(p[2], p[3]) for p in data["pins"] if p[0] == "eggs"]
for p in pl("sights"):
    if not near_any(p["x"], p["y"], have_eggs, 80):
        add("eggs", slug(f'{p["name"]}-{p["x"]}-{p["y"]}'), p["x"], p["y"], clean(p["name"]), (p.get("near") or p.get("area") or "").strip())

data["generated"] = "2026-12-15"
json.dump(data, open(args.pins, "w"), separators=(",", ":"), ensure_ascii=False)
json.dump({"added": added, "total": len(data["pins"])}, sys.stderr, indent=1)
print()
