// Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. Return the number of unique elements k.
// The first k elements of nums should hold the final result.
// Input: nums = [1, 1, 2]
// Output: k = 2, nums = [1, 2, _]
// Input: nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
// Output: k = 5, nums = [0, 1, 2, 3, 4, _, _, _, _, _]

function removeDuplicates(arr) {
    let slow = 1;
    let fast = 1;

    while (fast < arr.length) {
        if (arr[fast] !== arr[fast - 1]) {
            arr[slow] = arr[fast];
            slow++
        }
        fast++
    }
    return arr.slice(0, slow)
}

// console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]))




// You are given an integer array nums consisting of n elements, and an integer k.
// Find a contiguous subarray whose length is equal to k that has the maximum average value, and return this value.
// Input: nums = [1, 12, -5, -6, 50, 3], k = 4
// Output: 12.75
// Explanation: Subarray [12, -5, -6, 50] has the maximum sum of 51, and 51 / 4 = 12.75.

function contiguousArray(arr, k) {
    let windowSum = 0;
    for (let i = 0; i < k; i++) {
        windowSum += arr[i];
    }
    let maxSum = windowSum;
    for (let i = k; i < arr.length; i++) {
        windowSum += arr[i] - arr[i - k];
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum / k;
}

console.log(contiguousArray([1, 12, -5, -6, 50, 3], 4))

