# Logarithms in Big O Notation
Logirthms are used in BigO notation to describe algorithms that reduce the size of the input data set by a consistent factor with each operation. This is commonly seen in algorithms that divide the problem in half, such as binary search.

## Understanding Logarithmic Notation
To understand this logarithmic behavior, consider the base-2 logarithm, denoted as log₂(n). 

This represents the number of times you can divide n by 2 until you reach 1. For example:
- log₂(8) = 3, because 8 / 2 / 2 / 2 = 1
- log₂(16) = 4, because 16 / 2 / 2 / 2 / 2 = 1

It can also be represented as 2^k = n, where k is the number of times you can divide n by 2.


<div style="text-align: center;">
    <img src="../img/logs.png" alt="Log">
    <p><em>Figure 1 : Logarithmic relationship with exponents</em></p>
</div>
