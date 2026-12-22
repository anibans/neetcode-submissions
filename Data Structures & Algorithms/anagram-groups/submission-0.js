class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        if(strs.length<2) return [strs]

        const groupMap = new Map()

        for(let i=0;i<strs.length;i++){
            const string = strs[i].split("").sort().join("")
            const existingStr = groupMap.get(string) ?? []
            existingStr.push(strs[i])
            groupMap.set(string,existingStr)
        }

        return [...groupMap.values()]
    }
}
