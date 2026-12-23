"""Turns the exported rows into one record per person per logged day, the shape the dashboard reads.
Runs locally on tools/food-dash/data/*.json(l). No database access.

  python analyze.py          # writes app/public/food-dash/data/days.json (git-ignored) and prints a profile
"""
import json, pathlib, datetime as dt, collections as C, bisect

D = pathlib.Path(__file__).parent / 'data'
OUT = pathlib.Path(__file__).resolve().parents[2] / 'app/public/food-dash/data'; OUT.mkdir(parents=True, exist_ok=True)
START, END = dt.date(2026, 8, 1), dt.date(2026, 12, 22)     # END = last full day
LAUNCH = dt.date(2026, 11, 21)                              # sufficiency score live from this day

# the 7 fixed coach-portal slots; every custom meal type is mapped to the nearest by its default time
SLOT_IDS = {'d6a528b8-26fb-11ef-a2b6-0022486e34ba': 0, '8890099d-37e4-11ec-ae06-4ec4eb4dc0dd': 1, '8ccb64e7-37e4-11ec-ae06-4ec4eb4dc0dd': 2,
            '91210cf6-37e4-11ec-ae06-4ec4eb4dc0dd': 3, '955ad3c4-37e4-11ec-ae06-4ec4eb4dc0dd': 4, '994d3bcb-37e4-11ec-ae06-4ec4eb4dc0dd': 5, '9a7e4cdc-37e4-11ec-ae06-4ec4eb4dc0dd': 6}
SLOT_H = [6.5, 8.75, 11, 13.5, 17, 20.5, 22.5]; SHARE = [5, 20, 10, 30, 10, 20, 5]; CORE = (1, 3, 5)
RULES = dict(below=20, buffer=20, minBuf=3, slope=1, floor=-50); MEDAL = 80

day_of = lambda s: dt.date.fromisoformat(s[:10]) if s else None
ts = lambda s: dt.datetime.fromisoformat(s) if s else None
num = lambda v: float(v) if v not in (None, '') else 0.0

def credit(e, t):   # identical to MyTatvaCore diet/helper.js credit()
    if t <= 0: return 100
    low = t * (1 - RULES['below'] / 100)
    if e < low: return e / low * 100 if low > 0 else 100
    free = t + max(t * RULES['buffer'] / 100, RULES['minBuf'])
    if e <= free: return 100
    return max(RULES['floor'], 100 - (e - free) / t * 100 * RULES['slope'])

def meal_score(e, t):
    ch = [credit(e[k], t[k]) for k in ('protein', 'carbs', 'fats') if t[k] > 0]
    return sum(ch) / len(ch) if ch else 100

# ---------- reference tables ----------
MT = {m['meal_types_id']: m for m in json.load(open(D / 'meal_types.json'))}
def slot_of(mid, when=None):
    if mid in SLOT_IDS: return SLOT_IDS[mid]
    m = MT.get(mid); h = None
    if m and m.get('default_time'):
        p = str(m['default_time']).split(':'); h = int(p[0]) + int(p[1]) / 60
    elif when: h = when.hour + when.minute / 60
    return min(range(7), key=lambda k: abs(SLOT_H[k] - h)) if h is not None else 1

paid = C.defaultdict(list)   # program = a paid package longer than 30 days covering that day (same rule as operations-dashboards)
prel = {r['patient_plan_rel_id']: r for r in json.load(open(D / 'plan_rel.json'))}
for r in json.load(open(D / 'paid.json')):
    if r['is_deleted'] == 'Y' or not r['purchased_at'] or not r['expiry_date'] or (r['duration'] or 0) <= 30: continue
    pr = prel.get(r['patient_plan_rel_id'], {})
    paid[r['patient_id']].append((day_of(r['purchased_at']), day_of(r['expiry_date']), pr.get('disease') or 'Others'))
def program_on(p, d):
    for a, b, dis in paid.get(p, ()):
        if a <= d <= b: return dis
    return None

plans = C.defaultdict(list)
for p in json.load(open(D / 'diet_plans.json')):
    if p['status'] == 'approved' and p['is_active'] == 'Y' and p['is_deleted'] == 'N' and p['start_date'] and p['end_date']:
        plans[p['patient_id']].append(p)
for v in plans.values(): v.sort(key=lambda p: p['created_at'] or '')
pmeals = C.defaultdict(list)
for m in json.load(open(D / 'plan_meals.json')):
    if m['is_active'] == 'Y' and m['is_deleted'] == 'N' and m['hide_meal'] != 'Y': pmeals[m['diet_plans_id']].append(m)
tgt = {t['diet_plan_meal_rel_id']: t for t in json.load(open(D / 'meal_targets.json')) if t['is_active'] == 'Y'}
def plan_on(p, d):
    best = None
    for pl in plans.get(p, ()):
        if day_of(pl['start_date']) <= d <= day_of(pl['end_date']): best = pl   # latest created wins
    return best
PLAN_CACHE = {}
def plan_targets(pl):
    """{slot: {kcal, protein, carbs, fats}} for a plan; per-meal targets where set, else the plan total split by default shares."""
    if pl['diet_plans_id'] in PLAN_CACHE: return PLAN_CACHE[pl['diet_plans_id']]
    tot, out = num(pl['total_calories']), {}
    for m in pmeals.get(pl['diet_plans_id'], ()):
        k = slot_of(m['meal_types_id']); t = tgt.get(m['diet_plan_meal_rel_id'])
        if t and num(t['kcal']) > 0: v = dict(kcal=num(t['kcal']), protein=num(t['protein_g']), carbs=num(t['carbs_g']), fats=num(t['fats_g']))
        else:
            kc = tot * SHARE[k] / 100; v = dict(kcal=kc, protein=kc * num(pl['protein']) / 400, carbs=kc * num(pl['carbs']) / 400, fats=kc * num(pl['fat']) / 900)
        if v['kcal'] > 0:
            o = out.setdefault(k, dict(kcal=0, protein=0, carbs=0, fats=0))
            for x in o: o[x] += v[x]
    PLAN_CACHE[pl['diet_plans_id']] = out
    return out

# ---------- logs ----------
seen, logs = {}, []
for line in open(D / 'food_logs.jsonl'):
    r = json.loads(line)
    if r['is_deleted'] == 'Y' or r['is_active'] == 'N': continue
    k = r.get('client_request_id')
    if k:
        if k in seen: continue
        seen[k] = 1
    a = ts(r['achieved_datetime'])
    if not a or not (START <= a.date() <= END): continue
    r['_a'], r['_c'] = a, ts(r['created_at']); logs.append(r)

days = C.defaultdict(list)
for r in logs: days[(r['patient_id'], r['_a'].date())].append(r)

people = sorted({p for p, _ in days}); PID = {p: i for i, p in enumerate(people)}
DIS = ['Diabetes', 'Obesity', 'Fatty Liver - NASH', 'Hypertension', 'PCOS']
recs, prof = [], C.Counter()
for (p, d), rs in sorted(days.items(), key=lambda x: (x[0][1], x[0][0])):
    dis = program_on(p, d); pl = plan_on(p, d); T = plan_targets(pl) if pl else {}
    by = C.defaultdict(list)
    for r in rs: by[slot_of(r['meal_types_id'], r['_a'])].append(r)
    ways = [0] * 5; lag = [0, 0, 0]; pre = 0; hrs = []; comp = [-1] * 7; swaps, extras = [], []; dup = 0
    eaten_day = dict(kcal=0, protein=0, carbs=0, fats=0); meals_eaten = {}
    for k, items in by.items():
        e = dict(kcal=0, protein=0, carbs=0, fats=0)
        for r in items:
            for x, col in (('kcal', 'calories'), ('protein', 'protein'), ('carbs', 'carbs'), ('fats', 'fats')): e[x] += num(r[col]); eaten_day[x] += num(r[col])
            w = 1 if r['type'] == 'diet_plan' else 4 if r['source'] == 'kaira' else 2 if r['source'] == 'image' else 3 if r['source'] == 'audio' else 0
            ways[w] += 1
        meals_eaten[k] = e
        first = min(items, key=lambda r: r['_c'] or r['_a'])
        g = ((first['_c'] or first['_a']) - first['_a']).total_seconds() / 3600
        if g < -0.25: pre += 1
        lag[0 if g <= 1 else 1 if (first['_c'] or first['_a']).date() == d else 2] += 1
        hrs.append((first['_c'] or first['_a']).hour if (first['_c'] or first['_a']).date() == d else first['_a'].hour)
        names = C.Counter((r['food_name'] or '').strip().lower() for r in items if r['type'] == 'manual')
        if dup == 0 and any(v > 1 for v in names.values()): dup = 1
        if T:
            pt = [r for r in items if r['type'] == 'diet_plan']; mn = [r for r in items if r['type'] == 'manual']
            comp[k] = 3 if k not in T else 0 if pt and not mn else 1 if pt else 2
            if comp[k] == 2: swaps += [(r['food_name'] or '').strip()[:40] for r in mn]
            if comp[k] == 1: extras += [(r['food_name'] or '').strip()[:40] for r in mn]
    mask = sorted(by)
    # logged ahead: saved on the meal's day, more than 1.5 h before that slot's usual time; batch: 3+ meals all saved within 15 minutes
    firsts = {k: min((r['_c'] or r['_a']) for r in items) for k, items in by.items()}
    ahead = sum(1 for k, c in firsts.items() if c.date() == d and c.hour + c.minute / 60 < SLOT_H[k] - 1.5)
    fs = sorted(firsts.values()); batch = int(len(fs) >= 3 and (fs[-1] - fs[0]).total_seconds() <= 900)
    score = None; kcal = None; mac = None
    if T:
        dk = sum(t['kcal'] for t in T.values())
        tot = sum((T[k]['kcal'] / dk * 100) * meal_score(meals_eaten[k], T[k]) / 100 for k in T if k in meals_eaten)
        score = max(0, round(tot))
    complete = all(k in by for k in CORE)
    if complete:
        target = sum(t['kcal'] for t in T.values()) if T else None
        if target: kcal = round(100 * eaten_day['kcal'] / target, 1)
        if T:
            tt = {x: sum(t[x] for t in T.values()) for x in ('protein', 'carbs', 'fats')}
            mac = [credit(eaten_day[x], tt[x]) == 100 for x in ('protein', 'carbs', 'fats')] + [kcal is not None and 80 <= kcal <= 120]
    recs.append(dict(u=PID[p], d=(d - START).days, s='program' if dis else 'free', prog=DIS.index(dis) if dis in DIS else (5 if dis else -1), plan=1 if T else 0,
                     mask=mask, items=len(rs), ways=ways, lag=lag, pre=pre, ahead=ahead, batch=batch, hrs=hrs, comp=comp, swaps=swaps, extras=extras, score=score,
                     medal=score is not None and score >= MEDAL, complete=complete, kcal=kcal, mac=mac, out=kcal is not None and (kcal > 250 or kcal < 30), dup=dup,
                     kcal_abs=round(eaten_day['kcal'])))
    prof['days'] += 1; prof['plan_days'] += bool(T); prof['program_days'] += bool(dis)

out = dict(start=START.isoformat(), end=END.isoformat(), launch=LAUNCH.isoformat(), people=len(people), diseases=DIS + ['Other program'], records=recs)
(OUT / 'days.json').write_text(json.dumps(out, separators=(',', ':')))
print('logs kept', len(logs), '| person-days', len(recs), '| people', len(people), '|', dict(prof))
print('written', OUT / 'days.json', round((OUT / 'days.json').stat().st_size / 1e6, 1), 'MB')

# the dashboard loads this as a plain script so it works from the dev server with no fetch timing
(OUT / 'days.js').write_text('window.REAL=' + json.dumps(out, separators=(',', ':')) + ';')
