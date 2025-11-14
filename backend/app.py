"""Flask application for Café Fausse restaurant web application"""

from flask import Flask, render_template
from flask_vite import Vite

from api import api_bp

app = Flask(__name__)
vite = Vite(app)

# Register API blueprint
app.register_blueprint(api_bp)


@app.route("/")
def hello_world():
    """Root route handler"""
    return render_template("index.html")
