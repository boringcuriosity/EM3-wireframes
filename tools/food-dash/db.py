"""Read-only connections for the food-logging dashboard export.
Credentials come from EM3/.env and are never printed. Every query is capped in time."""
import os, pathlib
from dotenv import dotenv_values

ENV = dotenv_values(pathlib.Path(__file__).resolve().parents[2] / '.env')
MAX_MS = 20000   # ponytail: one cap for every query; raise per query only after EXPLAIN shows it's indexed

def mysql():
    import pymysql
    c = pymysql.connect(host=ENV['Host'], port=int(ENV.get('Port') or 3306), user=ENV['Username'], password=ENV['Password'],
                        connect_timeout=10, read_timeout=60, cursorclass=pymysql.cursors.DictCursor, autocommit=True, database=ENV.get('Database') or 'mytatva')
    with c.cursor() as cur:
        cur.execute('SET SESSION TRANSACTION READ ONLY')
        try: cur.execute(f'SET SESSION max_execution_time = {MAX_MS}')
        except Exception: pass   # MariaDB / old MySQL: fall back to read_timeout
    return c

def q(conn, sql, args=None):
    with conn.cursor() as cur:
        cur.execute(sql, args)
        return cur.fetchall()

def mongo():
    from pymongo import MongoClient
    return MongoClient(ENV['MongoDB_URI'], serverSelectionTimeoutMS=10000, socketTimeoutMS=60000,
                       readPreference='secondaryPreferred', appname='food-dash-readonly')
