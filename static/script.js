const size = 20
let grid = []

function generateGrid() {
    const container = document.getElementById("grid")
    container.innerHTML = ""
    grid = []

    for (let i = 0; i < size; i++) {
        let row = []
        for (let j = 0; j < size; j++) {
            let cell = document.createElement("div")
            cell.className = "cell"

            if (Math.random() < 0.3) {
                cell.classList.add("wall")
                row.push(1)
            } else {
                row.push(0)
            }

            // Dinaminis click: toggle wall / empty
            cell.addEventListener("click", () => {
                // start ir goal negali būti keičiami
                if (cell.classList.contains("start") || cell.classList.contains("goal")) return

                if (cell.classList.contains("wall")) {
                    cell.classList.remove("wall")
                    row[j] = 0
                } else {
                    cell.classList.add("wall")
                    row[j] = 1
                }

                grid[i] = row // atnaujinti grid
                solveMaze() // perskaičiuoti kelią
            })

            container.appendChild(cell)
        }
        grid.push(row)
    }

    // Start ir goal
    grid[0][0] = 0
    grid[size - 1][size - 1] = 0
    container.children[0].classList.add("start")
    container.children[size * size - 1].classList.add("goal")
}

async function solveMaze() {
    const cells = document.getElementsByClassName("cell")

    // Pašalinti seną kelią
    for (let c of cells) {
        c.classList.remove("path")
    }

    const response = await fetch("/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            grid: grid,
            start: [0, 0],
            goal: [size - 1, size - 1]
        })
    })

    const data = await response.json()
    const path = data.path

    if (!path) {
        console.log("Kelias nerastas!")
        return
    }

    // Animacija žingsnis po žingsnio
    for (let i = 0; i < path.length; i++) {
        const p = path[i]
        const index = p[0] * size + p[1]
        cells[index].classList.add("path")
        await new Promise(r => setTimeout(r, 20))
    }
}

// Pradinis tinklelis
generateGrid()