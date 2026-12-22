class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        return strs.length > 0 ? strs.join("thisisaspace") : "thisisempty"
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        return str==="thisisempty" ? [] : Array.from(str.split("thisisaspace"))
    }
}
