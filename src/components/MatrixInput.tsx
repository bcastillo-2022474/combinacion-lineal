import type { Matrix2x2 } from '../lib/matrix';

interface Props {
  label?: string;
  values: Matrix2x2;
  accentColor?: string;
  onChange: (next: Matrix2x2) => void;
}

export function MatrixInput({ label, values, accentColor = '#4F46E5', onChange }: Props) {
  function handleCell(r: number, c: number, e: React.ChangeEvent<HTMLInputElement>) {
    const next: Matrix2x2 = [[...values[0]], [...values[1]]] as Matrix2x2;
    next[r][c] = parseFloat(e.target.value) || 0;
    onChange(next);
  }

  const border = `2px solid ${accentColor}`;

  return (
    <div className="flex items-center gap-3">
      {label && (
        <span className="text-[#6B7280] italic text-sm min-w-[40px] text-right">
          {label}
        </span>
      )}
      <div className="flex items-stretch gap-1">
        {/* left bracket */}
        <div style={{ borderTop: border, borderBottom: border, borderLeft: border, borderRadius: '3px 0 0 3px', width: 7 }} />

        <div className="grid grid-cols-2 gap-1.5 px-1 py-1.5">
          {([0, 1] as const).map(r =>
            ([0, 1] as const).map(c => (
              <input
                key={`${r}-${c}`}
                type="number"
                defaultValue={values[r][c]}
                step="any"
                onChange={e => handleCell(r, c, e)}
                className="w-15 px-1 py-1.5 bg-[#F7F6F3] border border-[#E8E6E1] rounded-md text-[#3D4451] text-sm text-center focus:outline-none focus:border-[#4F46E5] transition-colors"
              />
            ))
          )}
        </div>

        {/* right bracket */}
        <div style={{ borderTop: border, borderBottom: border, borderRight: border, borderRadius: '0 3px 3px 0', width: 7 }} />
      </div>
    </div>
  );
}
