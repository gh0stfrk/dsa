/**
 * Step 1 - Understanding the Problem
 * 
 */


// Problem: Given an array of integers, return a new array containing only the even numbers from the original array.

/**
 * 
 * 1) Restating the problem in your own words
 * ==> Return an array of even numbers, when given an array of numbers as input.
 * 
 * 
 * 2) What are the input that goes into the problem ?
 * ==> An array of numbers (containing integers/float ?)
 * 
 * 
 * 3) What are the outputs that should come from the solution 
 * ==> An sub set array of even numbers from the input array.
 * 
 * 
 * 4) Can the output be determined from the input ?
 * ==> Yes
 * 
 * 
 * 5) How should I label the important pieces of data that are a part of the problem?
 * ==> getEvenNumbers(arrayOfNums)
 */


function getEvenNumbers(arrayOfNums) {
    return arrayOfNums.filter(num => num % 2 == 0)
}

console.log(getEvenNumbers([2, 3, 5, 6, 9.5]))