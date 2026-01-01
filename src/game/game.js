
/**
 * MEMORY PAIRS GAME LOGIC
 */

const CARD_VALUES = ["🍎", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🥝"];

/**
 * Create a shuffled board of cards (4x4 = 16 cards = 8 pairs)
 */
export function createShuffledBoard() {
  // Create pairs: each value appears twice
  const cards = [...CARD_VALUES, ...CARD_VALUES];
  
  // Fisher-Yates shuffle
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  
  return cards.map((value, index) => ({
    id: index,
    value,
    isFlipped: false,
    isMatched: false,
  }));
}

/**
 * Check if two cards match
 */
export function cardsMatch(card1, card2) {
  return card1.value === card2.value;
}

/**
 * Check if the game is over (all cards matched)
 */
export function isGameOver(cards) {
  return cards.every((card) => card.isMatched);
}

/**
 * Get current flipped cards (not yet matched)
 */
export function getFlippedCards(cards) {
  return cards.filter((card) => card.isFlipped && !card.isMatched);
}

