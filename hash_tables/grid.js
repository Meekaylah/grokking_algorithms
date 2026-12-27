const grid = []

for (let r = 0; r < 3; r++) {
    const row = []

    for (let c = 0; c < 4; c++) {
        row.push(0)
    }

    grid.push(row)
}

grid[1][2] = 1

console.log(grid)

const grid_better = Array.from({length: 3}, () => Array(4).fill(0))

console.log(grid_better)

console.log(grid_better.length)

console.log(grid_better[0].length)

grid_better[grid_better.length - 1][grid_better[0].length - 1] = 9
console.log(grid_better)

let counter = new Map([["One", 0]])

for (let r = 0; r < grid.length; r++) {
    for(let c = 0; c < grid[0].length; c++){
        if(grid[r][c] === 1) {
            counter.set("One", counter.get("One") + 1)
        }
    }
}

console.log(counter)

let countered = new Map()

for (let r = 0; r < grid.length; r++) {
    for(let c = 0; c < grid[0].length; c++){
        if(grid[r][c] === 1) {
            countered.set(String(grid[r][c]), (countered.get(String(grid[r][c])) || 0) + 1)
        }
    }
}

console.log(countered)
