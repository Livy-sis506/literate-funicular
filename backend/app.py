"""Flask application for Café Fausse restaurant web application"""

from flask import Flask, render_template
from flask_vite import Vite

app = Flask(__name__)
vite = Vite(app)


@app.route("/")
def hello_world():
    """Root route handler"""
    return render_template("index.html")
