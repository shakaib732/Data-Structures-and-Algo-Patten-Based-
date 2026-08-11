/*Given an integer array nums, return true if any value appears more than once in the array, otherwise return false. 

Input: nums = [1, 2, 3, 3]

Output: true

Input: nums = [1, 2, 3, 4]

Output: false

*/

function containsDuplicate(arr) {

    let numOccur = new Map()

    for (let i = 0; i < arr.length; i++) {
        if(numOccur.has(arr[i]))
            return true;
        numOccur.set(arr[i],'true')
    }
    return false;
}

console.log(containsDuplicate([1, 2, 3, 4]))

function containsDuplicate2(arr){
    return new Set(arr).size !== arr.length
}

console.log(containsDuplicate2([1, 2, 3, 4]))

