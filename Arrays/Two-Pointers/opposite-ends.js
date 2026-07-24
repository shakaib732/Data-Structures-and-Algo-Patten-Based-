// Given an array of integers nums, write a function that reverses the array in-place (meaning you modify the original array directly without allocating extra space for another array).
// Example
// Input: nums = [1, 2, 3, 4, 5]
// Output: nums becomes [5, 4, 3, 2, 1]

function reversesArray(arr) {
    let start = 0;
    let end = arr.length - 1;
    while (start < end) {
        [arr[start], arr[end]] = [arr[end], arr[start]]
        start += 1;
        end -= 1;
    }
    return arr;
}

//console.log(reversesArray([1, 2, 3, 4, 5]))



// Given a string s, determine if it is a palindrome. A palindrome is a word, phrase, or sequence that reads the same backward as forward.
// For this problem, assume the string contains only lowercase letters (no spaces, punctuation, or uppercase letters to worry about yet).
// Examples
// Input: s = "racecar"
// Output: true
// Input: s = "hello"
// Output: false


function isPlaindrome(str) {
    let arr = str.split('');
    let start = 0;
    let end = arr.length - 1;
    while (start < end) {
        if (arr[start] != arr[end])
            return false
        start += 1;
        end -= 1;
    }
    return true
}

// console.log(isPlaindrome('racecar'))




// Given a 1-indexed sorted array of integers numbers, find two numbers such that they add up to a specific target number.
// Return the indices of the two numbers (1-based) as an array [index1, index2].
// (Since the array is already sorted, you can use two pointers from opposite ends instead of checking every pair!)
// Examples
// Input: numbers = [2, 7, 11, 15], target = 9
// Output: [1, 2] (because 2 + 7 = 9, at 1-based indices 1 and 2)
// Input: numbers = [2, 3, 4], target = 6
// Output: [1, 3] (2 + 4 = 6)

function findTwo(arr, target) {
    let start = 0;
    let end = arr.length - 1;
    while (start < end) {
        let currentSum = arr[start] + arr[end]
        if (currentSum == target)
            return [start + 1, end + 1]
        if (target < currentSum)
            end -= 1;
        else
            start += 1
    }
    return 'not-found'
}

// console.log(findTwo([2, 7, 11, 15], 26))



// Problem Statement: Squares of a Sorted Array
// Given an array of integers nums sorted in non-decreasing order (e.g., [-4, -1, 0, 3, 10]), return an array of the squares of each number, also sorted in non-decreasing order.
// Why Opposite Ends?
// Because negative numbers become positive when squared, the largest squared values will always be at either the extreme left (far negative) or extreme right (far positive) of the sorted array.
// Example
// Input: nums = [-4, -1, 0, 3, 10]
// Output: [0, 1, 9, 16, 100]
// Explanation: Squaring each element gives [16, 1, 0, 9, 100]. Sorted, it becomes [0, 1, 9, 16, 100].
// Input: nums = [-7, -3, 2, 3, 11]
// Output: [4, 9, 9, 49, 121]


function squareArr(arr) {
    let squArr = new Array(arr.length);
    let start = 0;
    let end = arr.length - 1;
    let position = arr.length - 1;
    while (start <= end) {
        let startVal = Math.abs(arr[start]);
        let endVal = Math.abs(arr[end]);
        if (startVal < endVal) {
            squArr[position] = endVal * endVal;
            end -= 1
        }
        else {
            squArr[position] = startVal * startVal;
            start += 1
        }
        position -= 1
    }
    return squArr
}
console.log(squareArr([-4, -1, 0, 3, 10]))