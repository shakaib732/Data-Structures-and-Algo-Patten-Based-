/*
Given a string s, return true if it is a palindrome, otherwise return false.

A palindrome is a string that reads the same forward and backward. It is also case-insensitive and ignores all non-alphanumeric characters.

Note: Alphanumeric characters consist of letters (A-Z, a-z) and numbers (0-9).

Example 1:

Input: s = "Was it a car or a cat I saw?"

Output: true
Explanation: After considering only alphanumerical characters we have "wasitacaroracatisaw", which is a palindrome.

Example 2:

Input: s = "tab a cat"

Output: false
 */

function validPalindrome(s) {

    let str = s.toLowerCase().replace(/[^a-z0-9]/g, '')
    let start = 0;
    let end = str.length - 1;
    while (start < end) {
        if (str[start] !== str[end])
            return false;
        start += 1;
        end -= 1;
    }
    return true
}

console.log(validPalindrome('Was it a car or a cat I saw?'))

