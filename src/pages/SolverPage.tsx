import { useState } from 'react';
import type { Matrix2x2 } from '../lib/matrix';
import { formatNum } from '../lib/matrix';
import { solve } from '../lib/solver';
import type { SolveResult } from '../lib/solver';
import { MatrixInput } from '../components/MatrixInput';

interface Source {
  id: string;
  values: Matrix2x2;
}

function makeSource(): Source {
  return { id: crypto.randomUUID(), values: [[1, 0], [0, 1]] };
}

const INITIAL_SOURCES: Source[] = [
  { id: crypto.randomUUID(), values: [[1, 2], [0, 0]] },
  { id: crypto.randomUUID(), values: [[3, 1], [0, 0]] },
];

function Badge({ children, variant }: { children: React.ReactNode; variant: 'yes' | 'no' | 'independent' | 'dependent' }) {
  const styles = {
    yes:         'bg-green-50 text-green-700 border border-green-200',
    no:          'bg-red-50 text-red-600 border border-red-200',
    independent: 'bg-[#EEF2FF] text-[#4F46E5] border border-[#C7D2FE]',
    dependent:   'bg-amber-50 text-amber-700 border border-amber-200',
  };
  return (
    <span className={`inline-block px-3.5 py-1.5 rounded-md text-sm font-semibold mr-2 mb-2 ${styles[variant]}`}>
      {children}
    </span>
  );
}

function ScalarsDisplay({ result, sourceCount }: { result: SolveResult; sourceCount: number }) {
  if (!result.scalars) return null;

  return (
    <div className="mt-5 flex flex-col gap-4">
      <p className="text-[0.72rem] font-bold uppercase tracking-widest text-[#9CA3AF] m-0">
        Escalares
      </p>

      {/* Equation */}
      <div className="flex items-center gap-2 flex-wrap text-sm px-4 py-3 bg-[#F7F6F3] border border-[#E8E6E1] rounded-lg">
        {result.scalars.map((c, i) => (
          <span key={i} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-[#9CA3AF]">+</span>}
            <span className="text-[#4F46E5] font-bold tabular-nums">{formatNum(c)}</span>
            <span className="text-[#6B7280] italic">·M{i + 1}</span>
          </span>
        ))}
        <span className="text-[#9CA3AF] mx-1">=</span>
        <span className="text-[#6B7280] italic">B</span>
      </div>

      {/* Chips */}
      <div className="flex gap-2.5 flex-wrap">
        {result.scalars.map((c, i) => (
          <div key={i} className="flex flex-col items-center gap-1 bg-[#F7F6F3] border border-[#E8E6E1] rounded-lg px-4 py-2.5 min-w-[64px]">
            <span className="text-[0.7rem] text-[#9CA3AF] italic uppercase tracking-wide">c{i + 1}</span>
            <span className="text-lg font-bold text-[#4F46E5] tabular-nums">{formatNum(c)}</span>
          </div>
        ))}
      </div>

      {result.status === 'infinite-solutions' && (
        <p className="text-amber-600 text-xs italic m-0">
          * Solución particular (variables libres = 0). Existen infinitas soluciones
          ({result.freeVariables} variable{result.freeVariables > 1 ? 's' : ''} libre{result.freeVariables > 1 ? 's' : ''}).
        </p>
      )}
    </div>
  );
}

export function SolverPage() {
  const [target, setTarget] = useState<Matrix2x2>([[4, 7], [0, 0]]);
  const [sources, setSources] = useState<Source[]>(INITIAL_SOURCES);

  const result = solve(sources.map(s => s.values), target);

  function updateSource(id: string, values: Matrix2x2) {
    setSources(prev => prev.map(s => s.id === id ? { ...s, values } : s));
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col gap-9">
      <div>
        <h1 className="text-[1.9rem] font-bold text-[#1E2028] m-0">Resolver Escalares</h1>
        <p className="text-[#6B7280] text-sm mt-2 mb-0">
          Dado <strong>B</strong> y matrices <strong>M₁…Mₙ</strong>, encuentra los escalares
          tales que <strong>c₁·M₁ + … + cₙ·Mₙ = B</strong>
        </p>
      </div>

      {/* Target */}
      <section className="flex flex-col gap-3">
        <p className="text-[0.72rem] font-bold uppercase tracking-widest text-[#9CA3AF] m-0">
          Matriz objetivo (B)
        </p>
        <MatrixInput label="B =" values={target} onChange={setTarget} accentColor="#06B6D4" />
      </section>

      {/* Sources */}
      <section className="flex flex-col gap-3">
        <p className="text-[0.72rem] font-bold uppercase tracking-widest text-[#9CA3AF] m-0">
          Matrices fuente
        </p>
        <div className="flex flex-col gap-3 items-start">
          {sources.map((s, i) => (
            <div key={s.id} className="flex items-center gap-3">
              <MatrixInput
                label={`M${i + 1} =`}
                values={s.values}
                onChange={v => updateSource(s.id, v)}
              />
              <button
                onClick={() => setSources(prev => prev.filter(x => x.id !== s.id))}
                className="text-[#C4C4C4] hover:text-red-500 hover:bg-red-50 text-sm px-2 py-1 rounded transition-colors cursor-pointer border-none bg-transparent"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            onClick={() => setSources(prev => [...prev, makeSource()])}
            className="mt-1 bg-white border-2 border-dashed border-[#D1D5DB] text-[#9CA3AF] rounded-lg px-5 py-2 text-sm cursor-pointer hover:border-[#4F46E5] hover:text-[#4F46E5] transition-colors"
          >
            + Agregar Matriz
          </button>
        </div>
      </section>

      {/* Result */}
      <section className="bg-white border border-[#E8E6E1] rounded-xl p-6 shadow-sm">
        <p className="text-[0.72rem] font-bold uppercase tracking-widest text-[#9CA3AF] m-0 mb-4">
          Resultado
        </p>

        <Badge variant={result.status === 'no-solution' ? 'no' : 'yes'}>
          {result.status === 'no-solution'
            ? 'B NO es combinación lineal de las matrices'
            : 'B es combinación lineal de las matrices'}
        </Badge>

        <Badge variant={result.sourceIndependent ? 'independent' : 'dependent'}>
          Matrices fuente linealmente{' '}
          {result.sourceIndependent ? 'INDEPENDIENTES' : 'DEPENDIENTES'}
        </Badge>

        <ScalarsDisplay result={result} sourceCount={sources.length} />

        <p className="text-[#6B7280] text-sm leading-relaxed mt-4 pt-4 border-t border-[#E8E6E1] mb-0">
          {result.status === 'no-solution' &&
            'El sistema no tiene solución. Las matrices dadas no generan la matriz objetivo.'}
          {result.status === 'unique-solution' &&
            'Solución única. Los escalares mostrados son los únicos que satisfacen la ecuación.'}
          {result.status === 'infinite-solutions' &&
            'Infinitas soluciones. Se muestra una solución particular con las variables libres igual a 0.'}
          {' '}
          {result.sourceIndependent
            ? 'Las matrices fuente son linealmente independientes (ninguna se puede expresar como combinación de las otras).'
            : 'Las matrices fuente son linealmente dependientes (al menos una se puede expresar como combinación de las otras).'}
        </p>
      </section>
    </div>
  );
}
