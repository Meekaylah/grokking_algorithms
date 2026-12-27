const countLetters = (word) => {
    const counter = new Map()
    for(let l = 0; l < word.length; l++) {
        if(counter.has(word[l])) {
            counter.set(word[l], counter.get(word[l]) + 1)
        }
        else {
            counter.set(word[l], 1)
        }
    }
    return counter
}

console.log(countLetters(process.argv[2]))