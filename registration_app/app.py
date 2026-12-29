from datetime import date
import re, sqlite3
from pathlib import Path
from flask import Flask, jsonify, render_template, request
from werkzeug.security import generate_password_hash

BASE = Path(__file__).resolve().parent
DB = BASE / "registration.db"
app = Flask(__name__)

def connect():
    db = sqlite3.connect(DB)
    db.row_factory = sqlite3.Row
    return db

def init_db():
    with connect() as db:
        db.execute("""CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
            phone TEXT NOT NULL, dob TEXT NOT NULL, gender TEXT NOT NULL,
            password_hash TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )""")

def validate(data):
    errors = {}
    name = str(data.get("full_name", "")).strip()
    email = str(data.get("email", "")).strip()
    phone = str(data.get("phone", "")).strip()
    dob = str(data.get("dob", "")).strip()
    gender = str(data.get("gender", "")).strip()
    password = str(data.get("password", ""))
    confirm = str(data.get("confirm_password", ""))

    if not name: errors["full_name"] = "Please fill out this field."
    if not email: errors["email"] = "Please fill out this field."
    elif not re.fullmatch(r"[^\\s@]+@[^\\s@]+\\.[^\\s@]+", email):
        errors["email"] = "Please enter a valid email address."
    if not phone: errors["phone"] = "Please fill out this field."
    elif not re.fullmatch(r"[+]?\\d[\\d\\s()-]{5,19}", phone):
        errors["phone"] = "Please enter a valid phone number."
    if not dob: errors["dob"] = "Please fill out this field."
    else:
        try:
            if date.fromisoformat(dob) > date.today():
                errors["dob"] = "Date of birth cannot be in the future."
        except ValueError:
            errors["dob"] = "Please enter a valid date."
    if gender not in {"Male", "Female", "Other"}: errors["gender"] = "Please select a gender."
    if not password: errors["password"] = "Please fill out this field."
    if not confirm: errors["confirm_password"] = "Please fill out this field."
    elif password and password != confirm: errors["confirm_password"] = "Passwords do not match."
    if data.get("terms") not in (True, "true", "on", "1", 1):
        errors["terms"] = "Please accept the Terms and Conditions."
    return errors

@app.get("/api/health")
def health():
    return jsonify(status="ok"), 200

@app.post("/api/register")
def register_api():
    data = request.get_json(silent=True) or request.form.to_dict()
    errors = validate(data)
    if errors:
        return jsonify(success=False, message="Please correct the highlighted fields.", errors=errors), 400
    email = str(data["email"]).strip().lower()
    try:
        with connect() as db:
            cur = db.execute("""INSERT INTO users
                (full_name,email,phone,dob,gender,password_hash)
                VALUES (?,?,?,?,?,?)""",
                (str(data["full_name"]).strip(), email, str(data["phone"]).strip(),
                 str(data["dob"]), str(data["gender"]), generate_password_hash(str(data["password"]))))
            user_id = cur.lastrowid
    except sqlite3.IntegrityError:
        return jsonify(success=False, message="An account with this email already exists.",
                       errors={"email":"An account with this email already exists."}), 409
    return jsonify(success=True, message="Registration successful!", user_id=user_id), 201

@app.get("/")
def home():
    return render_template("register.html", today=date.today().isoformat())

@app.get("/login")
def login_placeholder():
    return render_template("login.html")

if __name__ == "__main__":
    init_db()
    app.run(host="127.0.0.1", port=5000, debug=True)
