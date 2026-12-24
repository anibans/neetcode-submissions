class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums = nums.sort((a, b) => a - b);
        const returnArray = [];

        for (let targetNum = 0; targetNum < nums.length - 2; targetNum++) {
            if (nums[targetNum] > 0) break;
            if (targetNum > 0 && nums[targetNum] === nums[targetNum - 1]) continue;
            let left = targetNum + 1;
            let right = nums.length - 1;

            while (left < right) {
                const sum = nums[targetNum] + nums[left] + nums[right];

                if (sum === 0) {
                    returnArray.push([nums[targetNum], nums[left], nums[right]]);
                    left++;
                    right--;

                    while (left < right && nums[left] === nums[left - 1]) left++;
                    while (left < right && nums[right] === nums[right + 1]) right--;
                } else {
                    sum > 0 ? right-- : left++;
                }
            }
        }

        return returnArray;
    }
}
