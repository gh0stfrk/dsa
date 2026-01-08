# What is big O
Big O notation measures algorithm efficiency by describing how performance scales with input size in the worst-case scenario, ignoring constants and lower-order terms to focus on scalability.

### Importance of Big O
- **Performance Analysis:** Helps evaluate how algorithms perform with large inputs.
- **Scalability:** Assists in choosing algorithms that can handle growth in data.
- **Optimization:** Guides developers in improving code efficiency.


### Common Types of Big O Notations

<div style="text-align: center;">
    <img src="../img/bigOChart.png" alt="Big O Chart">
    <p><em>Figure 1: Big O complexity comparison chart</em></p>
</div>


- **O(1) - Constant Time:** Execution time remains constant regardless of input size.
- **O(log n) - Logarithmic Time:** Execution time grows logarithmically with input size.
- **O(n) - Linear Time:** Execution time grows linearly with input size.
- **O(n²) - Quadratic Time:** Execution time grows quadratically with input size

### Detailed Chart 
<div style="text-align: center;">
    <img src="../img/detailed-chart.png" alt="Detailed Big O Chart">
    <p><em>Figure 2: Detailed Big O complexity comparison chart</em></p>
</div>

**Complexity classes:**

- **O(1)** – Executes in constant time regardless of input size.
- **O(log n)** – Reduces the problem size by a constant factor each step.
- **O(√n)** – Grows with the square root of the input, common in divisor-based logic.
- **O(n)** – Processes each input element exactly once.
- **O(n log n)** – Linear work combined with logarithmic division of the problem.
- **O(n²)** – Compares or processes every pair of elements.
- **O(n³)** – Uses three nested passes over the same input.
- **O(nᵏ)** – Polynomial-time algorithm with k nested iterations.
- **O(2ⁿ)** – Doubles the number of operations for every additional input element.
- **O(3ⁿ)** – Explores three recursive branches per input element.
- **O(kⁿ)** – General exponential growth with k possible choices per step.
- **O(n!)** – Evaluates all permutations of the input elements.

# Code Examples

### 1. Constant Time - O(1)
```javascript
function getFirst(arr) {
    return arr[0];
}
```
**Time Complexity:** O(1) - Always takes same time regardless of input size

**Space Complexity:** O(1) - No extra space needed

### 2. Linear Time - O(n)
```javascript
function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}
```
**Time Complexity:** O(n) - Loop runs n times

**Space Complexity:** O(1) - Only using one variable

### 3. Quadratic Time - O(n²)
```javascript
function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}
```
**Time Complexity:** O(n²) - Nested loops, each runs n times

**Space Complexity:** O(1) - Sorting in place

### 4. Logarithmic Time - O(log n)
```javascript
function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```
**Time Complexity:** O(log n) - Halves search space each iteration

**Space Complexity:** O(1) - Only using a few variables
