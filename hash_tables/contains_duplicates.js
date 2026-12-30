const contains_duplicates = (arr) => {
    const seen = new Set()

    for(const n of nums) {
        if(seen.has(n)){
            return true
        } else {
            seen.add(n)
        }
    }

    return false
}

// Pattern: loop through the array, keep a set of numbers seen so far, return true immediately a number is already in the set. O(n) time, O(n) space.