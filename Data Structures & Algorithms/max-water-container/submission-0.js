class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0;
        let right = heights.length - 1;
        let maxArea = 0;

        while (left < right) {
            let area = Math.min(heights[left], heights[right]) * (right - left);
            maxArea = area > maxArea ? area : maxArea;
            heights[left] < heights[right] ? left++ : right--;
        }
        return maxArea;
    }
}
