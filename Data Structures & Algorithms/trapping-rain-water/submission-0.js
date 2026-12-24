class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        if (height.length < 3) return 0;
        let totalWater = 0;
        let left = 0;
        let right = height.length - 1;
        let leftMax = height[0];
        let rightMax = height[height.length - 1];

        while (left < right) {
            if (height[left] < height[right]) {
                leftMax = Math.max(leftMax, height[left]);

                totalWater += leftMax - height[left];

                left++;
            } else {
                rightMax = Math.max(rightMax, height[right]);

                totalWater += rightMax - height[right];

                right--;
            }
        }

        return totalWater;
    }
}
