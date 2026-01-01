import { useEffect, useMemo, useState } from "react";
import { createShuffledBoard, cardsMatch, isGameOver } from "./game/game";
import Header from "./components/Header";
import Scores from "./components/Scores";
import Board from "./components/Board";
import Status from "./components/Status";

export default function App() {
  const [cards, setCards] = useState(createShuffledBoard());
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [scores, setScores] = useState({ 1: 0, 2: 0 });
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastTurnResult, setLastTurnResult] = useState(null);

  const gameOver = useMemo(() => isGameOver(cards), [cards]);

  // Determine winner or draw
  const winner = useMemo(() => {
    if (!gameOver) return null;
    if (scores[1] > scores[2]) return 1;
    if (scores[2] > scores[1]) return 2;
    return null;
  }, [gameOver, scores]);

  const isDraw = useMemo(() => {
    return gameOver && scores[1] === scores[2];
  }, [gameOver, scores]);

  function handleCardClick(index) {
    /* TODO: Implement the card click */
  }

  function resetGame() {
    /* TODO: Implement the reset game */
  }

  // Clear last turn result when a new turn starts
  useEffect(() => {
    if (flippedIndices.length === 0 && !isProcessing) {
      const timer = setTimeout(() => setLastTurnResult(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [flippedIndices, isProcessing]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl rounded-3xl bg-white shadow-lg border border-slate-200 p-6">
        <Header onReset={resetGame} />

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Scores scores={scores} />

          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <Status
              currentPlayer={currentPlayer}
              lastTurnResult={lastTurnResult}
              winner={winner}
              isDraw={isDraw}
            />
          </div>
        </div>

        <Board
          cards={cards}
          onCardClick={handleCardClick}
          disabled={isProcessing}
          gameOver={gameOver}
        />
      </div>
    </div>
  );
}
