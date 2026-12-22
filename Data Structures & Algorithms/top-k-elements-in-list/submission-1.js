class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        if(nums.length<2) return nums
        const frequencyMap = new Map()
        const returnArray = []

        for(let i=0;i<nums.length;i++){
            frequencyMap.set(nums[i],(frequencyMap.get(nums[i]) || 0)+1)
        }

        const bucket = Array.from({length:nums.length+1}, ()=>[])

        for(const [key,value] of frequencyMap){
            bucket[value].push(key)
        }

        for(let i=bucket.length-1;i>=0;i--){
            if(returnArray.length === k) return returnArray
            if(bucket[i].length)
            returnArray.push(...bucket[i].splice(0,k-returnArray.length))
        }

        return returnArray
    }
}
