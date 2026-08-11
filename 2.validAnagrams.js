/*Given two strings s and t, return true if the two strings are anagrams of each other, otherwise return false.

An anagram is a string that contains the exact same characters as another string, but the order of the characters can be different. 

Example 1:

Input: s = "racecar", t = "carrace"

Output: true
Example 2:

Input: s = "jar", t = "jam"

Output: false
*/


function validAnagrams(s, t) {

    if (s.length !== t.length)
        return false;

    let count = new Map();
    for(let char of s){
        count.set(char, (count.get(char) || 0) + 1);
    }

    for(let char of t){
        if(count.has(char) ==  false || count.get(char) === 0)
            return false;
        count.set(char,(count.get(char) - 1))
    }
    return true
}

console.log(validAnagrams('xx', 'x'))