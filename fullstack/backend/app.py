import os
import psycopg
from flask import Flask, request, jsonify
 
app = Flask(__name__)
 
def connect():
    return psycopg.connect(os.environ["DATABASE_URL"])
 
with connect() as conn:
    conn.execute("CREATE TABLE IF NOT EXISTS notes (id SERIAL PRIMARY KEY, text TEXT NOT NULL)")
 
@app.get("/api/notes")
def get_notes():
    with connect() as conn:
        rows = conn.execute("SELECT text FROM notes ORDER BY id").fetchall()
    return jsonify([row[0] for row in rows])
 
@app.post("/api/notes")
def add_note():
    with connect() as conn:
        conn.execute("INSERT INTO notes (text) VALUES (%s)", (request.json["text"],))
    return "", 201
 
app.run(host="0.0.0.0", port= int(os.environ.get("PORT", 5000)))
 