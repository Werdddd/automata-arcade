type TapeProps = {
  cells: string[];
  headPosition: number;
};

export default function Tape({ cells, headPosition }: TapeProps) {
  return (
    <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
      {cells.map((cell, index) => {
        const isActive = index === headPosition;
        return (
          <div key={`${cell}-${index}`} className="relative">
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-lg border text-xl font-bold transition ${
                isActive
                  ? "border-indigo-500 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-200"
                  : "border-slate-300 bg-slate-100 text-slate-700"
              }`}
            >
              {cell}
            </div>
            {isActive ? (
              <div className="mt-1 text-center text-xs font-medium text-indigo-600">
                Head
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
