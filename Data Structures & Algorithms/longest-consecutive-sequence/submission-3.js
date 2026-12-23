class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set(nums);
        let max = 0;

        for (let num = 0; num < nums.length; num++) {
            if (!set.has(nums[num] - 1)) {
                let currentValue = 1;
                while (set.has(nums[num] + currentValue)) {
                    currentValue++;
                }
                max = currentValue > max ? currentValue : max;
            }
        }
        return max;
    }
}
