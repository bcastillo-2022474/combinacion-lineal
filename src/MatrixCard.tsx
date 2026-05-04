import type { Matrix2x2, MatrixEntry } from './matrix';

interface Props {
  entry: MatrixEntry;
  index: number;
  onChange: (id: string, updated: Partial<MatrixEntry>) => void;
  onDelete: (id: string) => void;
}

export function MatrixCard({ entry, index, onChange, onDelete }: Props) {
  const { id, scalar, matrix } = entry;

  function handleScalar(e: React.ChangeEvent<HTMLInputElement>) {
    onChange(id, { scalar: parseFloat(e.target.value) || 0 });
  }

  function handleCell(row: number, col: number, e: React.ChangeEvent<HTMLInputElement>) {
    const next: Matrix2x2 = matrix.map(r => [...r]) as Matrix2x2;
    next[row][col] = parseFloat(e.target.value) || 0;
    onChange(id, { matrix: next });
  }

  return (
    <div className="matrix-card">
      <div className="card-header">
        <span className="matrix-label">M{index + 1}</span>
        <button className="delete-btn" onClick={() => onDelete(id)}>✕</button>
      </div>

      <div className="card-body">
        <div className="scalar-section">
          <label>c =</label>
          <input
            type="number"
            defaultValue={scalar}
            step="any"
            onChange={handleScalar}
          />
        </div>

        <div className="matrix-bracket-wrapper">
          <div className="bracket left" />
          <div className="matrix-grid">
            {([0, 1] as const).map(row =>
              ([0, 1] as const).map(col => (
                <input
                  key={`${row}-${col}`}
                  type="number"
                  defaultValue={matrix[row][col]}
                  step="any"
                  onChange={e => handleCell(row, col, e)}
                />
              ))
            )}
          </div>
          <div className="bracket right" />
        </div>
      </div>
    </div>
  );
}
