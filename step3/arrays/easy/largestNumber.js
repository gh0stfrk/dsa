
const cases = [
    [[0, 9, 2, 3, 1], 9],
    [[-1, -3, -9, 0], 0]
]





const largestNumber = (nums) => {
    return Math.max(...nums)
}


(()=>{
    cases.forEach((elmn, idx) => {
        const [input, expected] = elmn
        const result = largestNumber(input)
        if(result !== expected){
            console.error(`Test case ${idx + 1} failed: expected ${expected}, got ${result}`)
        }
        console.log(`Test ${idx} Passed.`)
    })
})()