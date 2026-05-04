export type Matrix2x2 = [[number, number], [number, number]];

const EPS = 1e-10;

export interface SolveResult {
  // Whether B is expressible as a linear combination of the given matrices
  isCombination: boolean;
  // If isCombination: the scalars c1..cn (one solution, or particular solution if infinite)
  scalars: number[] | null;
  // Whether the set {M1..Mn} is linearly independent (only meaningful when n <= 4)
  linearlyIndependent: boolean;
  // Number of free variables (0 = unique solution, >0 = infinite solutions)
  freeVariables: number;
  // Human-readable explanation
  explanation: string;
}

// Flatten a 2x2 matrix into a column vector [m00, m01, m10, m11]
function flatten(m: Matrix2x2): number[] {
  return [m[0][0], m[0][1], m[1][0], m[1][1]];
}

// Gauss-Jordan elimination on an augmented matrix [A | b]
// A is (rows x cols), b is (rows x 1)
// Returns { rref, pivotCols }
function gaussJordan(A: number[][], b: number[]): { rref: number[][], pivotCols: number[] } {
  const rows = A.length;
  const cols = A[0].length;
  // Build augmented matrix
  const M = A.map((row, i) => [...row, b[i]]);

  const pivotCols: number[] = [];
  let pivotRow = 0;

  for (let col = 0; col < cols && pivotRow < rows; col++) {
    // Find pivot
    let maxRow = pivotRow;
    for (let r = pivotRow + 1; r < rows; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[maxRow][col])) maxRow = r;
    }

    if (Math.abs(M[maxRow][col]) < EPS) continue;

    [M[pivotRow], M[maxRow]] = [M[maxRow], M[pivotRow]];

    // Scale pivot row
    const scale = M[pivotRow][col];
    for (let j = 0; j <= cols; j++) M[pivotRow][j] /= scale;

    // Eliminate column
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

export function solve(matrices: Matrix2x2[], target: Matrix2x2): SolveResult {
  const n = matrices.length;

  if (n === 0) {
    const isZero = flatten(target).every(v => Math.abs(v) < EPS);
    return {
      isCombination: isZero,
      scalars: isZero ? [] : null,
      linearlyIndependent: true,
      freeVariables: 0,
      explanation: isZero
        ? 'La combinación vacía es igual a la matriz cero.'
        : 'No hay matrices fuente. No se puede expresar el objetivo.',
    };
  }

  // Build system: each matrix contributes a column (its flattened form)
  // System: A * c = b, where A is 4×n, b is the flattened target
  const A = matrices.map(flatten); // A[i] is the i-th column (as array)
  // Transpose so rows are equations, columns are variables
  const rows = 4;
  const Atrans: number[][] = Array.from({ length: rows }, (_, r) =>
    A.map(col => col[r])
  );
  const b = flatten(target);

  const { rref, pivotCols } = gaussJordan(Atrans, b);

  const rank = pivotCols.length;
  const freeVariables = n - rank;

  // Check consistency: any row [ 0 0 ... 0 | nonzero ] means no solution
  const consistent = rref.every(row => {
    const allZeroCoeffs = row.slice(0, n).every(v => Math.abs(v) < EPS);
    return !allZeroCoeffs || Math.abs(row[n]) < EPS;
  });

  const linearlyIndependent = rank === n;

  if (!consistent) {
    return {
      isCombination: false,
      scalars: null,
      linearlyIndependent,
      freeVariables,
      explanation:
        'El sistema no tiene solución. La matriz objetivo NO es combinación lineal de las matrices dadas.',
    };
  }

  // Extract one particular solution (free vars = 0)
  const scalars = new Array(n).fill(0);
  for (let i = 0; i < pivotCols.length; i++) {
    scalars[pivotCols[i]] = rref[i][n];
  }

  let explanation: string;
  if (freeVariables === 0) {
    explanation =
      'Solución única. La matriz objetivo ES combinación lineal de las dadas, con los escalares mostrados.';
  } else {
    explanation =
      `Infinitas soluciones (${freeVariables} variable${freeVariables > 1 ? 's' : ''} libre${freeVariables > 1 ? 's' : ''}). ` +
      'La matriz objetivo ES combinación lineal de las dadas. Se muestra una solución particular (variables libres = 0).';
  }

  if (!linearlyIndependent) {
    explanation += ' Las matrices fuente son linealmente DEPENDIENTES entre sí.';
  } else {
    explanation += ' Las matrices fuente son linealmente INDEPENDIENTES entre sí.';
  }

  return { isCombination: true, scalars, linearlyIndependent, freeVariables, explanation };
}

export function formatNum(n: number): string {
  if (Math.abs(n) < 1e-9) return '0';
  const r = Math.round(n * 1e6) / 1e6;
  if (Number.isInteger(r)) return String(r);
  return r.toString();
}
