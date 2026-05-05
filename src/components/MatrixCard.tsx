import type { Matrix2x2 } from '../lib/matrix';
import { MatrixInput } from './MatrixInput';

interface Props {
  index: number;
  scalar: number;
  matrix: Matrix2x2;
  onScalarChange: (v: number) => void;
  onMatrixChange: (v: Matrix2x2) => void;
  onDelete: () => void;
}

export function MatrixCard({ index, scalar, matrix, onScalarChange, onMatrixChange, onDelete }: Props) {
  return (
    <div className="bg-white border border-[#E8E6E1] rounded-xl p-4 flex flex-col gap-3 min-w-[195px] shadow-sm">
      <div className="flex justify-between items-center">
        <span className="text-[#4F46E5] font-bold text-sm tracking-wide">M{index + 1}</span>
        <button
          onClick={onDelete}
          className="text-[#C4C4C4] hover:text-red-500 hover:bg-red-50 text-sm px-1.5 py-0.5 rounded transition-colors cursor-pointer border-none bg-transparent"
        >
          ✕
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <label className="text-[#9CA3AF] text-sm">c =</label>
          <input
            type="number"
            defaultValue={scalar}
            step="any"
            onChange={e => onScalarChange(parseFloat(e.target.value) || 0)}
            className="w-[76px] px-2 py-1 bg-[#F7F6F3] border border-[#E8E6E1] rounded-md text-[#3D4451] text-sm text-center focus:outline-none focus:border-[#4F46E5] transition-colors"
          />
        </div>

        <MatrixInput values={matrix} onChange={onMatrixChange} />
      </div>
    </div>
  );
}
