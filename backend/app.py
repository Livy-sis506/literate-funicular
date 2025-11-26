"""Flask application for Café Fausse restaurant web application"""

import os
import sys
from flask import Flask, redirect, render_template
from flask_vite import Vite
from flask_wtf.csrf import CSRFProtect

# Import models so they're registered with SQLModel metadata
from backend.models import (  # pylint: disable=unused-import
    Customer,
    Reservation,
)
from backend.api import api_bp
from backend.database import create_db_and_tables

app = Flask(__name__)

# Configure SECRET_KEY for CSRF protection
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-secret-key-change-in-production")

if app.debug:
    app.config["VITE_DEV_SERVER_URL"] = (
        f"http://localhost:{os.environ.get('VITE_PORT')}"
    )

vite = Vite(app)

# Initialize CSRF protection
csrf = CSRFProtect()
csrf.init_app(app)

# Initialize database tables on startup only when running the server
# Skip for vite commands like 'flask vite build' or 'flask vite start'
if len(sys.argv) > 1 and sys.argv[1] == "vite":
    # Skip database initialization for vite commands
    pass
else:
    # Initialize database for 'flask run' or when running directly
    try:
        create_db_and_tables()
    except Exception as e:
        app.logger.error("Failed to initialize database: %s", e)
        raise

# Register API blueprint
app.register_blueprint(api_bp)


@app.route("/")
def root():
    """Root route handler"""
    return render_template("index.html")


@app.route("/health", methods=["GET"])
def health():
    """Health check endpoint"""
    return "OK", 200


@app.route("/assets/<path:filename>")
def redirect_assets(filename):
    """Redirect /assets/* requests to /_vite/*"""
    return redirect(f"/_vite/{filename}")
