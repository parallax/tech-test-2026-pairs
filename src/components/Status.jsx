
export default function Status({ currentPlayer, lastTurnResult, winner, isDraw }) {
  let message = `Current turn: Player ${currentPlayer}`;
  
  if (winner) {
    message = `🎉 Winner: Player ${winner}`;
  } else if (isDraw) {
    message = "🤝 It's a draw";
  } else if (lastTurnResult === "match") {
    message = `✅ Match! Player ${currentPlayer} goes again`;
  } else if (lastTurnResult === "no-match") {
    message = `❌ No match`;
  }

  return (
    <div className="flex items-start justify-between gap-3">
      <p className="text-slate-800 font-medium" aria-live="polite">
        {message}
      </p>
    </div>
  );
}

