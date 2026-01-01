export default function Card({ card, onClick, disabled }) {
  const isFaceUp = card.isFlipped || card.isMatched;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isFaceUp}
      className={[
        "h-20 w-20 sm:h-24 sm:w-24",
        "rounded-2xl border border-slate-200",
        "flex items-center justify-center",
        "text-4xl font-extrabold tracking-tight",
        "transition-all duration-150",
        "focus:outline-none focus:ring-2 focus:ring-slate-300",
        isFaceUp
          ? card.isMatched
            ? "bg-green-100 border-green-300"
            : "bg-white"
          : "bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 hover:shadow-md hover:-translate-y-[1px]",
        !isFaceUp && !disabled
          ? "active:translate-y-0 active:scale-[0.99] cursor-pointer"
          : "",
        disabled && !isFaceUp
          ? "opacity-60 cursor-not-allowed"
          : "",
      ].join(" ")}
    >
      {isFaceUp ? card.value : ""}
    </button>
  );
}

