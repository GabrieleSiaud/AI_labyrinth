const size = 20
let grid = []

function generateGrid(){

    const container = document.getElementById("grid")
    container.innerHTML = ""

    grid = []

    for(let i=0;i<size;i++){

        let row = []

        for(let j=0;j<size;j++){

            let cell = document.createElement("div")
            cell.className="cell"

            if(Math.random()<0.3){
                cell.classList.add("wall")
                row.push(1)
            }else{
                row.push(0)
            }

            container.appendChild(cell)

        }

        grid.push(row)
    }

    grid[0][0] = 0
    grid[size-1][size-1] = 0

    container.children[0].classList.add("start")
    container.children[size*size-1].classList.add("goal")
}

function solveMaze(){

    fetch("/solve", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            grid: grid,
            start: [0,0],
            goal: [size-1,size-1]
        })
    })
    .then(response => response.json())
    .then(data => {

        const path = data.path
        const cells = document.getElementsByClassName("cell")

        if(!path){
            alert("Path not found!")
            return
        }

        path.forEach(p => {

            const index = p[0]*size + p[1]
            cells[index].classList.add("path")

        })

    })

}