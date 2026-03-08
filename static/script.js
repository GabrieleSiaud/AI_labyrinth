// script.js yra pagrindinis JavaScript failas, kuris generuoja tinklelio labirintą,
// leidžia vartotojui keisti sienas ir siunčia duomenis į Flask serverį, kad būtų rastas kelias
// nuo pradžios iki tikslo. Jis taip pat atvaizduoja rasto kelio vizualizaciją tinklelyje.
const size = 20
let grid = []

// Funkcija, kuri generuoja tinklelio labirintą su atsitiktinėmis sienomis.
function generateGrid() {
    const container = document.getElementById("grid")
    container.innerHTML = ""
    grid = []

    // Generuojame tinklelio duomenis ir atitinkamus HTML elementus
    for (let i = 0; i < size; i++) {
        let row = []
        // Kuriame eilutę tinklelio duomenų
        for (let j = 0; j < size; j++) {
            let cell = document.createElement("div")
            cell.className = "cell"

            if (Math.random() < 0.3) {
                cell.classList.add("wall")
                row.push(1)
            } else {
                row.push(0)
            }
            // Pridedame įvykio klausytoją, kuris leidžia vartotojui keisti sienas spustelėjus langelį
            cell.addEventListener("click", () => {
                if (cell.classList.contains("start") || cell.classList.contains("goal")) return

                if (cell.classList.contains("wall")) {
                    cell.classList.remove("wall")
                    row[j] = 0
                } else {
                    cell.classList.add("wall")
                    row[j] = 1
                }

                grid[i] = row
                solveMaze()
            })

            container.appendChild(cell)
        }
        grid.push(row)
    }

    grid[0][0] = 0
    grid[size - 1][size - 1] = 0
    container.children[0].classList.add("start")
    container.children[size * size - 1].classList.add("goal")
}
// Funkcija, kuri siunčia POST užklausą į Flask serverį su tinklelio duomenimis ir 
// atvaizduoja rasto kelio vizualizaciją tinklelyje.
async function solveMaze() {
    const cells = document.getElementsByClassName("cell")

    // Pašaliname ankstesnio kelio vizualizaciją, jei tokia yra
    for (let c of cells) {
        c.classList.remove("path")
    }

    // Siunčiame POST užklausą į Flask serverį su tinklelio duomenimis, pradžios ir tikslo koordinatėmis
    const response = await fetch("/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            grid: grid,
            start: [0, 0],
            goal: [size - 1, size - 1]
        })
    })

    const message = document.getElementById("message")
    message.textContent = ""

    const data = await response.json()
    const path = data.path

    // Jei kelias nerastas, informuojame vartotoją
    if (path === null) {
        message.textContent = "Kelias nerastas!"
        return
    }

    // Atvaizduojame rasto kelio vizualizaciją tinklelyje, pridedant "path" klasę kiekvienam langeliui, kuris yra kelyje
    for (let i = 0; i < path.length; i++) {
        const p = path[i]
        const index = p[0] * size + p[1]
        cells[index].classList.add("path")
        await new Promise(r => setTimeout(r, 20))
    }
}

generateGrid()