from flask import Flask, jsonify, render_template, request

from astar import astar

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/solve", methods=["POST"])
def solve():

    data = request.json
    grid = data["grid"]
    start = tuple(data["start"])
    goal = tuple(data["goal"])

    path = astar(grid, start, goal)

    return jsonify({"path": path})

if __name__ == "__main__":
    app.run(debug=True)