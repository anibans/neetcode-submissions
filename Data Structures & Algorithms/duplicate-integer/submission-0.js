class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        if(nums.length<2) return false
        const set = new Set()

        for(const value of nums){
            if(set.has(value)){
                return true
            }else{
                set.add(value)    
            }
        }
        return false
    }
}
