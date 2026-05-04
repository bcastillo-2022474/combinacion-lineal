export type Matrix2x2 = [[number, number], [number, number]];

export interface MatrixEntry {
  id: string;
  scalar: number;
  matrix: Matrix2x2;
}

export function linearCombination(entries: MatrixEntry[]): Matrix2x2 {
  const result: Matrix2x2 = [[0, 0], [0, 0]];
  for (const { scalar, matrix } of entries) {
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        result[i][j] += scalar * matrix[i][j];
      }
    }
  }
  return result;
}

export function formatNum(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return parseFloat(n.toFixed(6)).toString();
}
