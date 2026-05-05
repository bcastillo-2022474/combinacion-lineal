import { useState } from 'react';
import type { Matrix2x2 } from '../lib/matrix';
import { linearCombination, formatNum, identityMatrix } from '../lib/matrix';
import { MatrixCard } from '../components/MatrixCard';

interface Entry {
  id: string;
  scalar: number;
  matrix: Matrix2x2;
}

function makeEntry(): Entry {
  return { id: crypto.randomUUID(), scalar: 1, matrix: identityMatrix() };
}

const INITIAL: Entry[] = [
  { id: crypto.randomUUID(), scalar: 1, matrix: [[1, 0], [0, 1]] },
  { id: crypto.randomUUID(), scalar: 1, matrix: [[0, 1], [1, 0]] },
];

function ResultMatrix({ matrix }: { matrix: Matrix2x2 }) {
  const border = '2px solid #4F46E5';
  return (
    <div className="flex items-stretch gap-1 inline-flex">
      <div style={{ borderTop: border, borderBottom: border, borderLeft: border, borderRadius: '3px 0 0 3px', width: 7 }} />
      <div className="grid grid-cols-2 gap-2.5 px-2 py-2.5">
        {([0, 1] as const).map(r =>
          ([0, 1] as const).map(c => (
            <span
              key={`${r}-${c}`}
              className="flex items-center justify-center w-[70px] h-10 bg-[#EEF2FF] rounded-md text-[#4F46E5] font-bold text-base tabular-nums"
            >
              {formatNum(matrix[r][c])}
            </span>
          ))
        )}
      </div>
      <div style={{ borderTop: border, borderBottom: border, borderRight: border, borderRadius: '0 3px 3px 0', width: 7 }} />
    </div>
  );
}

export function CalculatorPage() {
  const [entries, setEntries] = useState<Entry[]>(INITIAL);

  const result = linearCombination(
    entries.map(e => e.scalar),
    entries.map(e => e.matrix)
  );

  function update(id: string, patch: Partial<Entry>) {
    setEntries(prev => prev.map(e => e.id === id ? { ...e, ...patch } : e));
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col items-center gap-9">
      <div className="text-center">
        <h1 className="text-[1.9rem] font-bold text-[#1E2028] m-0">
          Combinación Lineal de Matrices 2×2
        </h1>
        <p className="text-[#6B7280] italic mt-2">c₁·M₁ + c₂·M₂ + … + cₙ·Mₙ</p>
      </div>

      <div className="flex flex-wrap gap-4 justify-center w-full">
        {entries.map((e, i) => (
          <MatrixCard
            key={e.id}
            index={i}
            scalar={e.scalar}
            matrix={e.matrix}
            onScalarChange={v => update(e.id, { scalar: v })}
            onMatrixChange={v => update(e.id, { matrix: v })}
            onDelete={() => setEntries(prev => prev.filter(x => x.id !== e.id))}
          />
        ))}
      </div>

      <button
        onClick={() => setEntries(prev => [...prev, makeEntry()])}
        className="bg-white border-2 border-dashed border-[#D1D5DB] text-[#9CA3AF] rounded-lg px-6 py-2.5 text-sm cursor-pointer hover:border-[#4F46E5] hover:text-[#4F46E5] transition-colors"
      >
        + Agregar Matriz
      </button>

      <section className="text-center w-full">
        <p className="text-[0.72rem] font-bold uppercase tracking-widest text-[#9CA3AF] mb-4">
          Resultado
        </p>
        <ResultMatrix matrix={result} />
      </section>
    </div>
  );
}
