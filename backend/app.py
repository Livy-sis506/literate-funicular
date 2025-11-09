from flask import Flask, render_template
from flask_vite import Vite

app = Flask(__name__)
vite = Vite(app)


@app.route("/")
def hello_world():
    return render_template("index.html")
