"""Flask application for Café Fausse restaurant web application"""

import os

from flask import Flask, redirect, render_template
from flask_vite import Vite

from api import api_bp
from database import create_db_and_tables

# Import models so they're registered with SQLModel metadata
from models import Customer, Reservation  # noqa: F401  # pylint: disable=unused-import

app = Flask(__name__)
if app.debug:
    app.config["VITE_DEV_SERVER_URL"] = (
        f"http://localhost:{os.environ.get('VITE_PORT')}"
    )

vite = Vite(app)

# Initialize database tables on startup
try:
    create_db_and_tables()
except Exception as e:
    app.logger.error("Failed to initialize database: %s", e)
    raise

# Register API blueprint
app.register_blueprint(api_bp)


@app.route("/")
def hello_world():
    """Root route handler"""
    return render_template("index.html")


@app.route("/assets/<path:filename>")
def redirect_assets(filename):
    """Redirect /assets/* requests to /_vite/*"""
    return redirect(f"/_vite/{filename}")
