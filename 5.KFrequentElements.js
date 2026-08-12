/*Given an integer array nums and an integer k, return the k most frequent elements within the array.

The test cases are generated such that the answer is always unique.

You may return the output in any order.

Example 1:

Input: nums = [1,2,2,3,3,3], k = 2

Output: [2,3]
Example 2:

Input: nums = [7,7], k = 1

Output: [7]
 */


function KFrequentEelments(arr, k) {
    let count = new Map();
    for (let num of arr) {
        count.set(num, (count.get(num) || 0) + 1);
    }

    let buckets = Array.from({ length: arr.length + 1 }, () => []);

    for (let [num, freq] of count) {
        buckets[freq].push(num);
    }

    let res=[];

    for (let i = buckets.length - 1; i >= 0; i--){
        if(buckets[i].length > 0){
            for(let num of buckets[i])
            {
                res.push(num)
                if(res.length === k)
                    return res
            }
        }
    }
    return res
}

console.log(KFrequentEelments([1, 2, 2, 2, 3, 3, 3], 2))