"""Flask application for Café Fausse restaurant web application"""

import os

import requests
from flask import Flask, redirect, render_template, request, Response
from flask_vite import Vite

# Import models so they're registered with SQLModel metadata
from backend.models import (  # pylint: disable=unused-import
    Customer,
    Reservation,
)
from backend.api import api_bp
from backend.database import create_db_and_tables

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


@app.route("/src/<path:path>", methods=["GET", "HEAD", "OPTIONS"])
def proxy_vite_src(path):
    """Proxy /src/* requests to Vite dev server in development mode"""
    if app.debug and app.config.get("VITE_DEV_SERVER_URL"):
        vite_url = app.config["VITE_DEV_SERVER_URL"]
        try:
            # Forward the request to Vite dev server
            response = requests.request(
                method=request.method,
                url=f"{vite_url}/src/{path}",
                params=request.args,
                headers={key: value for (key, value) in request.headers if key != "Host"},
                stream=True,
                timeout=10,
                allow_redirects=False,
            )
            # Filter and forward headers (exclude hop-by-hop headers)
            excluded_headers = {
                "content-encoding",
                "content-length",
                "transfer-encoding",
                "connection",
            }
            headers = {
                key: value
                for (key, value) in response.headers.items()
                if key.lower() not in excluded_headers
            }
            # Return the response with appropriate headers
            return Response(
                response.content,
                status=response.status_code,
                headers=headers,
            )
        except requests.RequestException as e:
            app.logger.error(f"Error proxying to Vite: {e}")
            return f"Error proxying to Vite: {e}", 502
    # In production, this should be handled by static files
    return "Not found", 404
