from flask import Flask, request, redirect, render_template_string
import redis
import os

app = Flask(__name__)
db = redis.from_url(os.environ.get("REDIS_URL", "redis://redis:6379"), decode_responses=True)
 
PAGE = """
<h1>My To-Do List</h1>
<form method="post" action="/add">
  <input name="task" placeholder="New task" required>
  <button>Add</button>
</form>
<ul>
{% for task in tasks %}
  <li>
    {{ task }}
    <form method="post" action="/delete" style="display:inline">
      <input type="hidden" name="task" value="{{ task }}">
      <button>Done</button>
    </form>
  </li>
{% endfor %}
</ul>
"""
 
@app.get("/")
def home():
    return render_template_string(PAGE, tasks=db.lrange("tasks", 0, -1))
 
@app.post("/add")
def add():
    db.rpush("tasks", request.form["task"])
    return redirect("/")
 
@app.post("/delete")
def delete():
    db.lrem("tasks", 1, request.form["task"])
    return redirect("/")
 
app.run(host="0.0.0.0", port= int(os.environ.get("PORT", 5000)))
 