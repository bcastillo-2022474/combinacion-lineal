import { useState } from 'react';
import type { MatrixEntry, Matrix2x2 } from './matrix';
import { linearCombination, formatNum } from './matrix';
import { MatrixCard } from './MatrixCard';
import './App.css';

function makeEntry(
  scalar = 1,
  values: [number, number, number, number] = [1, 0, 0, 1]
): MatrixEntry {
  return {
    id: crypto.randomUUID(),
    scalar,
    matrix: [[values[0], values[1]], [values[2], values[3]]],
  };
}

const INITIAL: MatrixEntry[] = [
  makeEntry(1, [1, 0, 0, 1]),
  makeEntry(1, [0, 1, 1, 0]),
];

function ResultMatrix({ matrix }: { matrix: Matrix2x2 }) {
  return (
    <div className="matrix-bracket-wrapper">
      <div className="bracket left" />
      <div className="matrix-grid result-grid">
        {([0, 1] as const).map(row =>
          ([0, 1] as const).map(col => (
            <span key={`${row}-${col}`} className="result-cell">
              {formatNum(matrix[row][col])}
            </span>
          ))
        )}
      </div>
      <div className="bracket right" />
    </div>
  );
}

export default function App() {
  const [entries, setEntries] = useState<MatrixEntry[]>(INITIAL);

  const result = linearCombination(entries);

  function handleChange(id: string, updated: Partial<MatrixEntry>) {
    setEntries(prev =>
      prev.map(e => (e.id === id ? { ...e, ...updated } : e))
    );
  }

  function handleDelete(id: string) {
    setEntries(prev => prev.filter(e => e.id !== id));
  }

  return (
    <div className="app">
      <h1>Combinación Lineal de Matrices 2×2</h1>
      <p className="subtitle">c₁·M₁ + c₂·M₂ + … + cₙ·Mₙ</p>

      <div className="matrix-list">
        {entries.map((entry, i) => (
          <MatrixCard
            key={entry.id}
            entry={entry}
            index={i}
            onChange={handleChange}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <button className="add-btn" onClick={() => setEntries(prev => [...prev, makeEntry()])}>
        + Agregar Matriz
      </button>

      <section className="result-section">
        <h2>Resultado</h2>
        <ResultMatrix matrix={result} />
      </section>
    </div>
  );
}
