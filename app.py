# app.py yra pagrindinis Flask serverio failas, kuris apdoroja užklausas ir naudoja A* algoritmą labirintų sprendimui. 
# Jis turi du maršrutus: pagrindinį ("/") ir "/solve", kuris priima POST užklausas su labirinto duomenimis ir 
# grąžina rasto kelio rezultatus.
from flask import Flask, jsonify, render_template, request

from astar import astar

app = Flask(__name__)

# Pagrindinis maršrutas, kuris atvaizduoja pagrindinį puslapį su tinkleliu ir mygtukais
@app.route("/")
def index():
    return render_template("index.html")

# Maršrutas, kuris apdoroja POST užklausas su labirinto duomenimis ir grąžina rasto kelio rezultatus
@app.route("/solve", methods=["POST"])
def solve():

    data = request.json
    grid = data["grid"]
    start = tuple(data["start"])
    goal = tuple(data["goal"])

    path = astar(grid, start, goal)

    return jsonify({"path": path})

# Paleidžiame Flask serverį, kuris bus pasiekiamas naršyklėje adresu http://localhost:5000
if __name__ == "__main__":
    app.run(debug=True)