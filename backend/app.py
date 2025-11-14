"""Flask application for Café Fausse restaurant web application"""

from flask import Flask, render_template
from flask_vite import Vite

from api import api_bp
from database import create_db_and_tables

# Import models so they're registered with SQLModel metadata
from models import Customer, Reservation  # noqa: F401  # pylint: disable=unused-import

app = Flask(__name__)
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
