
const cases = [
    [[0, 9, 2, 3, 1], 3],
    [[-1, -3, -9, 0], -1]
]





const secondlargestNumber = (nums) => {
    nums.splice(nums.indexOf(Math.max(...nums)), 1)
    return Math.max(...nums)
}


(() => {
    cases.forEach((elmn, idx) => {
        const [input, expected] = elmn
        const result = secondlargestNumber(input)
        const message = result !== expected ?
            `Test case ${idx + 1} failed: expected ${expected}, got ${result}` :
            `Test ${idx + 1} Passed.`
        console.log(message)
    })
})()