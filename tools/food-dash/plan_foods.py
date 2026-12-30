"""The foods coaches put in diet plans: how often each is assigned, with its calories, protein, carbs and fats.
Read only, in small indexed chunks with pauses. Writes tools/food-dash/data/plan_foods_top2000.csv (git-ignored).

  python plan_foods.py
"""
import csv, time, collections as C, pathlib, re, json
import db

OUT = pathlib.Path(__file__).parent / 'data'; OUT.mkdir(exist_ok=True)
TOP = 2000
chunks = lambda xs, n: (xs[i:i + n] for i in range(0, len(xs), n))
ph = lambda n: ','.join(['%s'] * n)
def num(v):   # numbers can come as text with a unit, e.g. '655.00 kcal'
    m = re.match(r'\s*(-?\d+(?:\.\d+)?)', str(v)) if v is not None else None
    return float(m.group(1)) if m else None

c = db.mysql(); t0 = time.time()
CACHE = OUT / 'plan_foods_counts.json'
if CACHE.exists():   # counts from an earlier run (no patient ids in it): skip the heavy pull
    G = {int(k): v for k, v in json.load(open(CACHE)).items()}
else:
    G = None
def pull():
    # 1. plans a user was given: approved, or approved earlier and since replaced (inactive)
    plans = {r['diet_plans_id']: r['patient_id'] for r in db.q(c, "SELECT diet_plans_id, patient_id FROM diet_plans WHERE status IN ('approved','inactive') AND is_deleted='N' AND patient_id IS NOT NULL")}
    print(len(plans), 'plans')
    # 2. their meals (indexed on diet_plans_id)
    meal_plan = {}
    for ch in chunks(list(plans), 500):
        for r in db.q(c, f"SELECT diet_plan_meal_rel_id, diet_plans_id FROM diet_plan_meal_rel WHERE diet_plans_id IN ({ph(len(ch))}) AND is_deleted='N'", ch):
            meal_plan[r['diet_plan_meal_rel_id']] = r['diet_plans_id']
        time.sleep(.2)
    print(len(meal_plan), 'plan meals')
    # 3. the foods in those meals (indexed on diet_plan_meal_rel_id); counted here, never stored row by row
    F = C.defaultdict(lambda: {'n': 0, 'plans': set(), 'pts': set(), 'names': C.Counter(), 'units': C.Counter()})
    rows = 0
    for k, ch in enumerate(chunks(list(meal_plan), 1000)):
        for r in db.q(c, f"SELECT diet_plan_meal_rel_id, food_item_id, food_name, quantity, unit_option_id FROM diet_plan_meal_options_rel WHERE diet_plan_meal_rel_id IN ({ph(len(ch))}) AND is_deleted='N'", ch):
            if not r['food_item_id']: continue
            f = F[r['food_item_id']]; pl = meal_plan[r['diet_plan_meal_rel_id']]
            f['n'] += 1; f['plans'].add(pl); f['pts'].add(plans[pl]); f['names'][(r['food_name'] or '').strip()] += 1; f['units'][(r['unit_option_id'], r['quantity'])] += 1
            rows += 1
        if k % 20 == 0: print(' chunk', k, rows, 'rows', f'{time.time() - t0:.0f}s')
        time.sleep(.3)
    print(rows, 'plan food rows,', len(F), 'distinct foods')
    return {i: {'n': f['n'], 'plans': len(f['plans']), 'people': len(f['pts']), 'name': f['names'].most_common(1)[0][0], 'unit': f['units'].most_common(1)[0][0]} for i, f in F.items()}
if G is None:
    G = pull(); json.dump(G, open(CACHE, 'w'))   # counts only, no patient ids

# 4. the top foods by how many people were given them, then by plans
top = sorted(G, key=lambda i: (-G[i]['people'], -G[i]['plans'], -G[i]['n']))[:TOP]
info, nut, dec, meas, unitname = {}, C.defaultdict(dict), {}, C.defaultdict(dict), {}
for ch in chunks(top, 500):
    p = ph(len(ch))
    for r in db.q(c, f"SELECT FOOD_ITEM_ID, FOOD_NAME, COMMON_NAMES, CALORIES_CALCULATED_FOR, DELETED FROM food_item WHERE FOOD_ITEM_ID IN ({p})", ch): info[r['FOOD_ITEM_ID']] = r
    for r in db.q(c, f"SELECT FOOD_ID, NUTRIENT_ID, MEASURE FROM food_nutrients WHERE FOOD_ID IN ({p}) AND NUTRIENT_ID IN (1,2,3,5)", ch): nut[r['FOOD_ID']][r['NUTRIENT_ID']] = num(r['MEASURE'])
    for r in db.q(c, f"SELECT food_item_id, Energy_kcal, Protein, `Carbohydrate, by difference` carbs, `Total lipid (fat)` fat FROM food_nutrition WHERE food_item_id IN ({p})", ch): dec[r['food_item_id']] = r   # decimals, where this table has the food
    for r in db.q(c, f"SELECT FOOD_ID, UNIT_OPTION_ID, BASIC_UNIT_MEASURE, DEFAULT_MEASURE FROM food_measure WHERE FOOD_ID IN ({p})", ch): meas[r['FOOD_ID']][r['UNIT_OPTION_ID']] = r
    time.sleep(.3)
uids = list({u for m in meas.values() for u in m} | {G[i]['unit'][0] for i in top if G[i]['unit'][0]})
for ch in chunks(uids, 1000):
    for r in db.q(c, f"SELECT UNIT_OPTION_ID, UNIT_NAME FROM measurement_unit_options WHERE UNIT_OPTION_ID IN ({ph(len(ch))})", ch): unitname[r['UNIT_OPTION_ID']] = r['UNIT_NAME']
    time.sleep(.2)

# 5. per base (food_item.CALORIES_CALCULATED_FOR, usually 100 g) and per the coach's usual serving, the app's own scaling
def per_base(i):
    d, n = dec.get(i), nut.get(i, {})
    pick = lambda dk, nk: num(d[dk]) if d and num(d[dk]) is not None else n.get(nk)
    return pick('Energy_kcal', 5), pick('Protein', 1), pick('carbs', 3), pick('fat', 2)
def per_unit(i, u):
    m = meas.get(i, {}).get(u); base = num(info.get(i, {}).get('CALORIES_CALCULATED_FOR'))
    if not m or not base or not num(m['BASIC_UNIT_MEASURE']): return None
    k = num(m['BASIC_UNIT_MEASURE']) / base
    return [None if v is None else round(v * k, 1) for v in per_base(i)]

with open(OUT / 'plan_foods_top2000.csv', 'w', newline='') as fh:
    w = csv.writer(fh)
    w.writerow(['rank', 'food_item_id', 'food_name', 'people_assigned', 'plans', 'times_in_plans', 'base_grams', 'kcal_per_base', 'protein_g_per_base', 'carbs_g_per_base', 'fats_g_per_base',
                'usual_serving', 'serving_unit_grams', 'kcal_per_unit', 'protein_g_per_unit', 'carbs_g_per_unit', 'fats_g_per_unit', 'deleted_in_catalogue'])
    for k, i in enumerate(top, 1):
        f, inf = G[i], info.get(i, {})
        u, qty = f['unit']
        b = per_base(i); pu = per_unit(i, u) or [None] * 4; m = meas.get(i, {}).get(u)
        w.writerow([k, i, inf.get('FOOD_NAME') or f['name'], f['people'], f['plans'], f['n'], inf.get('CALORIES_CALCULATED_FOR'),
                    *[None if v is None else round(v, 1) for v in b], f"{qty:g} {unitname.get(u, '')}".strip() if qty else unitname.get(u, ''),
                    m and m['BASIC_UNIT_MEASURE'], *pu, inf.get('DELETED')])
print('written', OUT / 'plan_foods_top2000.csv', f'{time.time() - t0:.0f}s')
