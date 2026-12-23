"""Food-logging export, read-only, in small steps.

  python export.py schema          # step 1: table shapes, indexes, row estimates (metadata only)
  python export.py logs 2026-09-01 # step 2: food logs from that date, one week per query, after an EXPLAIN check

Patient ids are replaced with a salted hash before anything is written. Output goes to tools/food-dash/data/ (git-ignored).
"""
import sys, json, hashlib, datetime as dt, pathlib, time
import db

OUT = pathlib.Path(__file__).parent / 'data'; OUT.mkdir(exist_ok=True)
SALT = (OUT / '.salt').read_text() if (OUT / '.salt').exists() else None
if SALT is None:
    import secrets; SALT = secrets.token_hex(16); (OUT / '.salt').write_text(SALT)
pid = lambda x: hashlib.sha256((SALT + str(x)).encode()).hexdigest()[:16]

TABLES = ['patient_food_item_logs', 'meal_types', 'diet_plans', 'diet_plan_meal_rel', 'diet_plan_meal_target',
          'patient_plan_package_duration_rel', 'patient_plan_rel', 'patient_goal_rel', 'goal_master']
MAX_SCAN = 200_000   # ponytail: refuse any query the planner expects to scan more rows than this without an index

def guard(conn, sql, args):
    """EXPLAIN first; refuse full scans of big tables."""
    for r in db.q(conn, 'EXPLAIN ' + sql, args):
        if r.get('type') == 'ALL' and (r.get('rows') or 0) > MAX_SCAN:
            raise SystemExit(f"refused: full scan of {r.get('table')} (~{r.get('rows')} rows). Needs an index or a different filter.")
    return True

def schema():
    c = db.mysql(); out = {}
    est = {r['TABLE_NAME']: r for r in db.q(c, "SELECT TABLE_NAME, TABLE_ROWS, ROUND(DATA_LENGTH/1048576) mb FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME IN %s", (tuple(TABLES),))}
    for t in TABLES:
        if t not in est: out[t] = 'missing'; continue
        cols = db.q(c, f'SHOW COLUMNS FROM `{t}`')
        idx = db.q(c, f'SHOW INDEX FROM `{t}`')
        out[t] = {'rows_est': est[t]['TABLE_ROWS'], 'mb': est[t]['mb'],
                  'columns': [(x['Field'], x['Type']) for x in cols],
                  'indexes': sorted({(x['Key_name'], x['Seq_in_index'], x['Column_name']) for x in idx})}
    (OUT / 'schema.json').write_text(json.dumps(out, indent=1, default=str))
    for t, v in out.items():
        print(t, v if v == 'missing' else f"~{v['rows_est']} rows, {v['mb']} MB, {len(v['columns'])} cols, indexed: {sorted({i[2] for i in v['indexes']})}")

LOG_COLS = ('patient_id, meal_types_id, food_item_id, food_name, quantity, calories, protein, carbs, fats, type, source, '
            'diet_plan_meal_options_rel_id, achieved_datetime, created_at, updated_at, is_active, is_deleted, client_request_id')

def logs(start, stop=None):
    c = db.mysql(); day = dt.date.fromisoformat(start); end = dt.date.fromisoformat(stop) if stop else dt.date.today() + dt.timedelta(days=1)
    f = open(OUT / 'food_logs.jsonl', 'a')
    while day < end:
        nxt = min(day + dt.timedelta(days=7), end)
        sql = f'SELECT {LOG_COLS} FROM patient_food_item_logs WHERE updated_at >= %s AND updated_at < %s'   # updated_at is indexed; meal time is not
        guard(c, sql, (day, nxt))
        t0 = time.time(); rows = db.q(c, sql, (day, nxt))
        for r in rows:
            r['patient_id'] = pid(r['patient_id'])
            f.write(json.dumps(r, default=str) + '\n')
        print(day, '→', nxt, len(rows), 'rows', f'{time.time() - t0:.1f}s'); f.flush()
        day = nxt; time.sleep(1.5)   # a pause between weeks keeps the load on the replica flat

def chunks(xs, n=300):
    for i in range(0, len(xs), n): yield xs[i:i + n]

def context(start='2026-08-01'):
    c = db.mysql()
    ids = [r['patient_id'] for r in db.q(c, 'SELECT DISTINCT patient_id FROM patient_food_item_logs WHERE updated_at >= %s', (start,))]
    print(len(ids), 'loggers since', start)
    save = lambda name, rows: (OUT / f'{name}.json').write_text(json.dumps(rows, default=str)) or print(name, len(rows))
    save('meal_types', db.q(c, 'SELECT meal_types_id, meal_type, `keys`, default_time, order_no FROM meal_types'))
    plans, meals, targets, paid, prel = [], [], [], [], []
    for ch in chunks(ids):
        ph = ','.join(['%s'] * len(ch))
        plans += db.q(c, f"SELECT diet_plans_id, patient_id, start_date, end_date, total_calories, protein, fat, carbs, status, is_active, is_deleted, approved_on, created_at FROM diet_plans WHERE patient_id IN ({ph})", ch)
        targets += db.q(c, f"SELECT diet_plan_meal_rel_id, patient_id, kcal, protein_g, carbs_g, fats_g, is_active FROM diet_plan_meal_target WHERE patient_id IN ({ph})", ch)
        paid += db.q(c, f"SELECT patient_id, patient_plan_rel_id, plan_master_id, duration, purchased_at, expiry_date, status, is_active, is_deleted, created_at FROM patient_plan_package_duration_rel WHERE patient_id IN ({ph})", ch)
        prel += db.q(c, f"SELECT patient_plan_rel_id, patient_id, plan_name, plan_type, therapy_area, disease, transaction_id IS NOT NULL AND transaction_id LIKE '%%free%%' AS free_txn, is_active, is_deleted, created_at FROM patient_plan_rel WHERE patient_id IN ({ph})", ch)
        time.sleep(.5)
    pids = [p['diet_plans_id'] for p in plans]
    for ch in chunks(pids, 500):
        ph = ','.join(['%s'] * len(ch))
        meals += db.q(c, f"SELECT diet_plan_meal_rel_id, diet_plans_id, meal_types_id, hide_meal, start_time, end_time, is_active, is_deleted FROM diet_plan_meal_rel WHERE diet_plans_id IN ({ph})", ch)
        time.sleep(.3)
    for rows in (plans, targets, paid, prel):
        for r in rows: r['patient_id'] = pid(r['patient_id'])
    save('diet_plans', plans); save('plan_meals', meals); save('meal_targets', targets); save('paid', paid); save('plan_rel', prel)

def explain():
    c = db.mysql()
    for r in db.q(c, f'EXPLAIN SELECT {LOG_COLS} FROM patient_food_item_logs WHERE updated_at >= %s AND updated_at < %s', ('2026-12-01', '2026-12-08')):
        print({k: r[k] for k in ('table', 'type', 'key', 'rows', 'Extra')})

if __name__ == '__main__':
    {'schema': lambda: schema(), 'logs': lambda: logs(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None), 'explain': lambda: explain(), 'context': lambda: context()}[sys.argv[1]]()
