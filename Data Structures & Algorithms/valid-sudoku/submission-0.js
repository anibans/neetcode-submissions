class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rows = Array.from({ length: 9 }, () => new Set());
        const cols = Array.from({ length: 9 }, () => new Set());
        const boxes = Array.from({ length: 9 }, () => new Set());

        for (let row = 0; row < board.length; row++) {
            for (let col = 0; col < board[row].length; col++) {
                const rowValue = board[row][col];

                if (rowValue !== ".") {
                    if (rows[row].has(rowValue)) return false;
                    rows[row].add(rowValue);

                    if (cols[col].has(rowValue)) return false;
                    cols[col].add(rowValue);
                }

                const boxIndex = Math.floor(row / 3) * 3 + Math.floor(col / 3);

                if (rowValue !== ".") {
                    if (boxes[boxIndex].has(rowValue)) return false;
                    boxes[boxIndex].add(rowValue);
                }
            }
        }
        return true;
    }
}
