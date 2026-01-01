
export default function Header({ onReset }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Parallax Memory Pairs
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Match all the pairs to win the game.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onReset}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 active:scale-95"
        >
          Reset Game
        </button>
      </div>
    </div>
  );
}

