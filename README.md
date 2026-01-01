# Parallax Memory Pairs - Technical Test

![Finished Game](./finished-game.png)

## Time allowed: 2 hours

### Step 1 - Planning (30 minutes)

On an internal hack day, your team is tasked with creating a game, 'Parallax Memory Pairs'.
Your team has decided to split in half, with half of the team diving straight into coding a proof-of-concept, and the other half planning it out.
You're in the planning group.

Task: Using the whiteboard, plan how you would build the game, discussing your thinking with us as you go. Feel free to write pseudo code.

## Requirements

- The game will have 2 players
- The board is a 4x4 grid by default (16 cards total = 8 pairs)
- Each turn, the current player flips two different face-down cards
- If the two cards match:
  - They remain face-up (matched)
  - The current player scores 1 point
  - The current player takes another turn
- If the two cards do not match:
  - They remain visible briefly, then flip back face-down
  - Turn passes to the other player
- The game ends when all pairs are matched
- The winner is the player with the highest score; equal scores result in a draw
- Card placement must be randomised at the start of each game
- Hitting "Reset Game" must re-shuffle the board (a new layout each time)
- The UI must clearly indicate whose turn it is, each player's score, the result of the last turn, and winner or draw at game end
- A Reset Game button must allow starting a new game at any time
- While two non-matching cards are temporarily revealed, the UI must prevent additional flips until they're hidden again

## Deliverables

- Landing page that displays the board with interactive 4x4 grid. UI polish is secondary to correctness.
- A Status component to display current player, "Match / No match" feedback, and Winner / Draw state at the end
- A Card component that supports face-down, face-up, and matched states with click-to-flip behaviour
- Turn management logic ensuring players can't flip more than two cards in a turn, can't flip already matched cards, and can't flip the same card twice in one turn
- Match detection and scoring system
- End-of-game detection that locks the board once complete
- Write unit tests regarding player turns

### Step 2 - Implementation (1 hour)

Planning is done, you have a good feel for the game's mechanics. Your colleague has made some excellent progress.

Task: Use your knowledge of the game to review your colleague's code and help them finish off it off, **without using AI**. Write unit tests.

Note: Whilst you can't use AI generative coding, you can still use search engines at any time.

### Step 3 - Finish the project, then add new Features, using AI (30 minutes)

Use AI to finish the project and discuss AI's changes with us

Note: First 10 minutes with just Copilot, then full use of AI after that

If you have time, choose from the following features to implement using AI:

1. Difficulty selector: 2x2, 4x4, 6x6 (or any even square up to 6x6)
2. Move counter per player (or total turns)
3. Timer + best time (single game) shown on completion
4. Persist scores across resets (until page refresh)
5. Single-player mode (one player only; track time/moves)
6. Seeded shuffle mode (optional input) so test runs can be deterministic
