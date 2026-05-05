// A 2x2 matrix represented as two rows
export type Matrix2x2 = [[number, number], [number, number]];

export function zeroMatrix(): Matrix2x2 {
  return [[0, 0], [0, 0]];
}

export function identityMatrix(): Matrix2x2 {
  return [[1, 0], [0, 1]];
}

// Flatten row-major: [[a,b],[c,d]] → [a, b, c, d]
export function flatten(m: Matrix2x2): [number, number, number, number] {
  return [m[0][0], m[0][1], m[1][0], m[1][1]];
}

// Scale a matrix by a scalar
export function scale(s: number, m: Matrix2x2): Matrix2x2 {
  return [
    [s * m[0][0], s * m[0][1]],
    [s * m[1][0], s * m[1][1]],
  ];
}

// Add two matrices element-wise
export function add(a: Matrix2x2, b: Matrix2x2): Matrix2x2 {
  return [
    [a[0][0] + b[0][0], a[0][1] + b[0][1]],
    [a[1][0] + b[1][0], a[1][1] + b[1][1]],
  ];
}

// Compute c1*M1 + c2*M2 + ... + cn*Mn
export function linearCombination(
  scalars: number[],
  matrices: Matrix2x2[]
): Matrix2x2 {
  return matrices.reduce(
    (acc, m, i) => add(acc, scale(scalars[i], m)),
    zeroMatrix()
  );
}

// Format a number for display
export function formatNum(n: number): string {
  if (Math.abs(n) < 1e-9) return '0';
  const r = Math.round(n * 1e6) / 1e6;
  if (Number.isInteger(r)) return String(r);
  return r.toString();
}
