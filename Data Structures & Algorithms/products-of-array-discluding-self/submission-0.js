class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let leftProduct = 1;
        let rightProduct = 1;
        let productArray = Array.from({ length: nums.length }, () => 1);

        for (let i = 1; i < nums.length; i++) {
            leftProduct = leftProduct * nums[i - 1];
            rightProduct = rightProduct * nums[nums.length - i];
            productArray[i] *= leftProduct;
            productArray[nums.length - i - 1] *= rightProduct;
        }
        return productArray
    }
}
