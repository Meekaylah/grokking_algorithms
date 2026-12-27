const asc = (arr) => {
    arr.sort((a,b) => a - b)

    return arr
}

const desc = (arr) => {
    arr.sort((a,b) => b - a)

    return arr
}

console.log(`Ascending: ${asc([10, 9, 1, 100])} \nDescending: ${desc([10, 9, 1, 100])}`)