import type { Color } from '../App';

export const floodFill = (
  board: Color[][], 
  targetColor: Color, 
  newColor: Color,
  rows: number,
  cols: number
): Color[][] => {
  if (targetColor === newColor) return board;
  
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const queue: [number, number][] = [[0, 0]];
  const result = board.map(row => [...row]);
  
  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    
    if (r < 0 || r >= rows || c < 0 || c >= cols || visited[r][c] || result[r][c] !== targetColor) {
      continue;
    }
    
    result[r][c] = newColor;
    visited[r][c] = true;
    
    // Add adjacent cells
    queue.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
  
  return result;
};

export const checkWinCondition = (board: Color[][]): boolean => {
  if (board.length === 0) return false;
  
  const firstColor = board[0][0];
  return board.every(row => row.every(cell => cell === firstColor));
};

export const generateRandomBoard = (rows: number, cols: number, colors: Color[]): Color[][] => {
  const board: Color[][] = [];
  
  for (let i = 0; i < rows; i++) {
    const row: Color[] = [];
    for (let j = 0; j < cols; j++) {
      row.push(colors[Math.floor(Math.random() * colors.length)]);
    }
    board.push(row);
  }
  
  // Ensure the starting corner has a consistent color
  board[0][0] = colors[0];
  return board;
};