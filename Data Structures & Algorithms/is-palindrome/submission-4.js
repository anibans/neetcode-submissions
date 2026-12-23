class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        s = s.trim()
        if(s.length<1) return true
        const regex = /[A-Za-z0-9]/g;

        let straightString = s.match(regex);
        if(straightString === null || straightString.length<2) return true
        let left = 0;
        let right = straightString.length - 1;

        while (left < right) {
            const leftChar = straightString[left].charCodeAt(0);
            const rightChar = straightString[right].charCodeAt(0);

            if (leftChar !== rightChar) {
                if (Math.abs(leftChar - rightChar) !== 32) return false;
                if(leftChar < 58 || rightChar < 58) return false
            }
            left++;
            right--;
        }

        return true;
    }
}
