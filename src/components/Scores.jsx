
export default function Scores({ scores }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <h2 className="text-sm font-semibold text-slate-700">Score</h2>

      <div className="mt-3 flex items-center gap-4">
        <div className="rounded-xl bg-white border border-slate-200 px-3 py-2">
          <p className="text-xs text-slate-500">Player 1</p>
          <p className="text-2xl font-bold text-blue-600">{scores[1]}</p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 px-3 py-2">
          <p className="text-xs text-slate-500">Player 2</p>
          <p className="text-2xl font-bold text-rose-600">{scores[2]}</p>
        </div>
      </div>
    </div>
  );
}

