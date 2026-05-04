import { useState } from 'react';
import type { Matrix2x2 } from './solver';
import { solve, formatNum } from './solver';
import './SolverPage.css';

function makeMatrix(): { id: string; values: Matrix2x2 } {
  return { id: crypto.randomUUID(), values: [[1, 0], [0, 1]] };
}

function MatrixInput({
  label,
  values,
  onChange,
  bracketColor = '#818cf8',
}: {
  label: string;
  values: Matrix2x2;
  onChange: (v: Matrix2x2) => void;
  bracketColor?: string;
}) {
  function handleCell(r: number, c: number, e: React.ChangeEvent<HTMLInputElement>) {
    const next: Matrix2x2 = [[ ...values[0] ], [ ...values[1] ]] as Matrix2x2;
    next[r][c] = parseFloat(e.target.value) || 0;
    onChange(next);
  }

  return (
    <div className="matrix-input-group">
      <span className="matrix-input-label">{label}</span>
      <div className="matrix-bracket-wrapper">
        <div className="bracket left" style={{ borderColor: bracketColor }} />
        <div className="matrix-grid">
          {([0, 1] as const).map(r =>
            ([0, 1] as const).map(c => (
              <input
                key={`${r}-${c}`}
                type="number"
                defaultValue={values[r][c]}
                step="any"
                onChange={e => handleCell(r, c, e)}
              />
            ))
          )}
        </div>
        <div className="bracket right" style={{ borderColor: bracketColor }} />
      </div>
    </div>
  );
}

export function SolverPage() {
  const [target, setTarget] = useState<Matrix2x2>([[4, 7], [0, 0]]);
  const [sources, setSources] = useState([
    { id: crypto.randomUUID(), values: [[1, 2], [0, 0]] as Matrix2x2 },
    { id: crypto.randomUUID(), values: [[3, 1], [0, 0]] as Matrix2x2 },
  ]);

  const result = solve(sources.map(s => s.values), target);

  function updateSource(id: string, values: Matrix2x2) {
    setSources(prev => prev.map(s => s.id === id ? { ...s, values } : s));
  }

  function deleteSource(id: string) {
    setSources(prev => prev.filter(s => s.id !== id));
  }

  return (
    <div className="solver-page">
      <h1>Resolver Escalares</h1>
      <p className="subtitle">
        Dado <strong>B</strong> y matrices <strong>M₁…Mₙ</strong>, encuentra los escalares
        tales que <strong>c₁·M₁ + … + cₙ·Mₙ = B</strong>
      </p>

      {/* Target matrix */}
      <section className="solver-section">
        <h2>Matriz objetivo (B)</h2>
        <MatrixInput
          label="B ="
          values={target}
          onChange={setTarget}
          bracketColor="#22d3ee"
        />
      </section>

      {/* Source matrices */}
      <section className="solver-section">
        <h2>Matrices fuente</h2>
        <div className="sources-list">
          {sources.map((s, i) => (
            <div key={s.id} className="source-row">
              <MatrixInput
                label={`M${i + 1} =`}
                values={s.values}
                onChange={v => updateSource(s.id, v)}
              />
              <button className="delete-btn" onClick={() => deleteSource(s.id)}>✕</button>
            </div>
          ))}
          <button className="add-btn" onClick={() => setSources(prev => [...prev, makeMatrix()])}>
            + Agregar Matriz
          </button>
        </div>
      </section>

      {/* Result */}
      <section className="solver-section result-section">
        <h2>Resultado</h2>

        <div className={`status-badge ${result.isCombination ? 'yes' : 'no'}`}>
          {result.isCombination
            ? 'B es combinación lineal de las matrices'
            : 'B NO es combinación lineal de las matrices'}
        </div>

        <div className={`status-badge ${result.linearlyIndependent ? 'independent' : 'dependent'}`}>
          Las matrices fuente son linealmente{' '}
          {result.linearlyIndependent ? 'INDEPENDIENTES' : 'DEPENDIENTES'}
        </div>

        {result.isCombination && result.scalars && (
          <div className="scalars-section">
            <h3>Escalares</h3>
            <div className="equation-display">
              {result.scalars.map((c, i) => (
                <span key={i} className="scalar-term">
                  {i > 0 && <span className="op">+</span>}
                  <span className="scalar-val">{formatNum(c)}</span>
                  <span className="scalar-name">·M{i + 1}</span>
                </span>
              ))}
              <span className="op">=</span>
              <span className="scalar-name">B</span>
            </div>

            <div className="scalars-list">
              {result.scalars.map((c, i) => (
                <div key={i} className="scalar-chip">
                  <span className="chip-label">c{i + 1}</span>
                  <span className="chip-value">{formatNum(c)}</span>
                </div>
              ))}
            </div>

            {result.freeVariables > 0 && (
              <p className="free-vars-note">
                * Solución particular (variables libres = 0). Existen infinitas soluciones.
              </p>
            )}
          </div>
        )}

        <p className="explanation">{result.explanation}</p>
      </section>
    </div>
  );
}
