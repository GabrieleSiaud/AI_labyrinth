# A* algoritmas labirintų sprendimui
import heapq

# grid: 2D sąrašas, kur 0 - laisva, 1 - siena, >1 - papildoma siena 
def astar(grid, start, goal):
    # A* algoritmas su manhatano heuristika ir papildomu baudos tašku už sienas
    rows, cols = len(grid), len(grid[0])
    open_set = []
    heapq.heappush(open_set, (0, start))
    came_from = {}
    g_score = {start: 0}

    # Heuristika: manhatano atstumas + baudos taškai už sienas aplink
    def heuristic(a, b):
        base = abs(a[0]-b[0]) + abs(a[1]-b[1])
        obstacle_penalty = sum(
            1 for dx in [-1,0,1] for dy in [-1,0,1]
            if 0 <= a[0]+dx < rows and 0 <= a[1]+dy < cols and grid[a[0]+dx][a[1]+dy] == 1
        )
        return base + obstacle_penalty

    # Pagrindinis A* algoritmas
    while open_set:
        # Išimame mazgą su mažiausiu f = g + h
        current = heapq.heappop(open_set)[1]
        # Jei pasiekėme tikslą, atstatome kelią
        if current == goal:
            path = []
            while current in came_from:
                path.append([current[0], current[1]])
                current = came_from[current]
            path.append([start[0], start[1]])
            path.reverse()
            return path

        # Tikriname kaimynus
        x, y = current
        neighbors = [(x+1,y),(x-1,y),(x,y+1),(x,y-1)]

        # Apskaičiuojame g ir f kaimynams, atsižvelgiant į sienas
        for nx, ny in neighbors:
            if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] != 1:
                move_cost = 1 + grid[nx][ny]
                new_g = g_score[current] + move_cost

                if (nx,ny) not in g_score or new_g < g_score[(nx,ny)]:
                    g_score[(nx,ny)] = new_g
                    f = new_g + heuristic((nx,ny), goal)
                    heapq.heappush(open_set,(f,(nx,ny)))
                    came_from[(nx,ny)] = current

    return None