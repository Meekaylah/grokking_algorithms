const unique = (arr) => {
    let set = new Set(arr)

    arr = [...set]

    return arr
}

console.log(unique(process.argv[2]))