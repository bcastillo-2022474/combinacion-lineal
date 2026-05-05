import { type Matrix2x2, flatten } from './matrix';

const EPS = 1e-10;

export type SolveStatus =
  | 'no-solution'       // B is not a linear combination of the given matrices
  | 'unique-solution'   // exactly one set of scalars works
  | 'infinite-solutions'; // infinitely many scalars work (free variables exist)

export interface SolveResult {
  status: SolveStatus;
  // One solution (particular solution when infinite). null when no-solution.
  scalars: number[] | null;
  // Whether the source matrices themselves are linearly independent
  sourceIndependent: boolean;
  // How many free variables exist in the solution (0 when unique)
  freeVariables: number;
}

// ------------------------------------------------------------
// Gauss-Jordan elimination on the augmented matrix [A | b]
// A: rows×cols,  b: rows×1
// Returns the reduced row echelon form and which columns have pivots
// ------------------------------------------------------------
function gaussJordan(
  A: number[][],
  b: number[]
): { rref: number[][]; pivotCols: number[] } {
  const rows = A.length;
  const cols = A[0].length;

  // Build augmented matrix [A | b]
  const M = A.map((row, i) => [...row, b[i]]);

  const pivotCols: number[] = [];
  let pivotRow = 0;

  for (let col = 0; col < cols && pivotRow < rows; col++) {
    // Partial pivoting: find the row with the largest absolute value in this column
    let maxRow = pivotRow;
    for (let r = pivotRow + 1; r < rows; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[maxRow][col])) maxRow = r;
    }

    if (Math.abs(M[maxRow][col]) < EPS) continue; // no pivot in this column

    // Swap current pivot row with the best candidate
    [M[pivotRow], M[maxRow]] = [M[maxRow], M[pivotRow]];

    // Normalize pivot row so the pivot becomes 1
    const pivotVal = M[pivotRow][col];
    for (let j = 0; j <= cols; j++) M[pivotRow][j] /= pivotVal;

    // Eliminate all other entries in this column (full Gauss-Jordan, not just forward)
    for (let r = 0; r < rows; r++) {
      if (r === pivotRow) continue;
      const factor = M[r][col];
      for (let j = 0; j <= cols; j++) M[r][j] -= factor * M[pivotRow][j];
    }

    pivotCols.push(col);
    pivotRow++;
  }

  return { rref: M, pivotCols };
}

// ------------------------------------------------------------
// Given matrices M1..Mn and a target B, solve:
//   c1*M1 + c2*M2 + ... + cn*Mn = B
// for the scalars c1..cn.
//
// This is a linear system  A * c = b  where:
//   - each Mi contributes one column to A (its 4 entries flattened)
//   - b is the flattened target B
//   - A is therefore 4×n
// ------------------------------------------------------------
export function solve(matrices: Matrix2x2[], target: Matrix2x2): SolveResult {
  const n = matrices.length;

  // Edge case: no source matrices
  if (n === 0) {
    const isZero = flatten(target).every(v => Math.abs(v) < EPS);
    return {
      status: isZero ? 'unique-solution' : 'no-solution',
      scalars: isZero ? [] : null,
      sourceIndependent: true,
      freeVariables: 0,
    };
  }

  // Build the 4×n matrix A (rows = equations, columns = unknowns)
  const b = flatten(target) as number[];
  const A: number[][] = Array.from({ length: 4 }, (_, row) =>
    matrices.map(m => flatten(m)[row])
  );

  const { rref, pivotCols } = gaussJordan(A, b);
  const rank = pivotCols.length;
  const freeVariables = n - rank;

  // Check consistency: a row [0 0 ... 0 | nonzero] means no solution
  const consistent = rref.every(row => {
    const allZeroLeft = row.slice(0, n).every(v => Math.abs(v) < EPS);
    return !allZeroLeft || Math.abs(row[n]) < EPS;
  });

  if (!consistent) {
    return {
      status: 'no-solution',
      scalars: null,
      sourceIndependent: rank === n,
      freeVariables,
    };
  }

  // Extract a particular solution (free variables set to 0)
  const scalars = new Array<number>(n).fill(0);
  for (let i = 0; i < pivotCols.length; i++) {
    scalars[pivotCols[i]] = rref[i][n];
  }

  return {
    status: freeVariables === 0 ? 'unique-solution' : 'infinite-solutions',
    scalars,
    sourceIndependent: rank === n,
    freeVariables,
  };
}
