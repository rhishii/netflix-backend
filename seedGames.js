const mongoose = require("mongoose");
require("dotenv").config();

const DUMMY_GAMES = [
  {
    name: "Stranger Memory Match",
    genre: "Puzzle",
    rating: "9.1/10",
    year: "2026",
    desc: "Flip neon cards and match every Netflix icon pair in as few moves as possible.",
    poster: "http://localhost:3000/assets/game-memory.svg",
    cover: "http://localhost:3000/assets/game-memory.svg",
    gameKey: "memory",
    badge: "Puzzle",
  },
  {
    name: "Squid Arcade Snake",
    genre: "Arcade",
    rating: "8.9/10",
    year: "2026",
    desc: "Steer the crimson serpent across the dark grid, collect orbs, and beat your high score.",
    poster: "http://localhost:3000/assets/game-snake.svg",
    cover: "http://localhost:3000/assets/game-snake.svg",
    gameKey: "snake",
    badge: "Arcade",
  },
  {
    name: "Red Light Reflex",
    genre: "Action",
    rating: "8.7/10",
    year: "2026",
    desc: "Wait for the signal to turn green and click instantly to record your fastest reaction time.",
    poster: "http://localhost:3000/assets/game-reflex.svg",
    cover: "http://localhost:3000/assets/game-reflex.svg",
    gameKey: "reflex",
    badge: "Action",
  },
  {
    name: "Cinema Trivia Challenge",
    genre: "Quiz",
    rating: "9.0/10",
    year: "2026",
    desc: "Test your cinema and streaming knowledge across rapid-fire multiple-choice rounds.",
    poster: "http://localhost:3000/assets/game-trivia.svg",
    cover: "http://localhost:3000/assets/game-trivia.svg",
    gameKey: "trivia",
    badge: "Quiz",
  },
  {
    name: "Neon Tic-Tac-Toe",
    genre: "Strategy",
    rating: "8.6/10",
    year: "2026",
    desc: "Challenge a smart CPU opponent in a classic 3x3 X vs O strategy showdown.",
    poster: "http://localhost:3000/assets/game-tictactoe.svg",
    cover: "http://localhost:3000/assets/game-tictactoe.svg",
    gameKey: "tictactoe",
    badge: "Strategy",
  },
  {
    name: "Number Guess Vault",
    genre: "Puzzle",
    rating: "8.4/10",
    year: "2026",
    desc: "Crack the secret 1 to 100 vault code using Higher/Lower clues in minimal tries.",
    poster: "http://localhost:3000/assets/game-guess.svg",
    cover: "http://localhost:3000/assets/game-guess.svg",
    gameKey: "guess",
    badge: "Puzzle",
  },
  {
    name: "Whack-a-Demogorgon",
    genre: "Action",
    rating: "8.8/10",
    year: "2026",
    desc: "Hit targets as fast as they appear on the 3x3 grid before the 20-second timer runs out.",
    poster: "http://localhost:3000/assets/game-whack.svg",
    cover: "http://localhost:3000/assets/game-whack.svg",
    gameKey: "whack",
    badge: "Action",
  },
  {
    name: "Rock Paper Scissors Showdown",
    genre: "Arcade",
    rating: "8.5/10",
    year: "2026",
    desc: "Go head-to-head against the arcade bot and rack up winning streaks.",
    poster: "http://localhost:3000/assets/game-rps.svg",
    cover: "http://localhost:3000/assets/game-rps.svg",
    gameKey: "rps",
    badge: "Arcade",
  },
];

async function ensureGamesSeeded(GameModel) {
  const existingDocs = await GameModel.find({}, { name: 1 });
  const existingNames = new Set(
    existingDocs.map((doc) => (doc.name || "").trim().toLowerCase())
  );

  const toInsert = DUMMY_GAMES.filter(
    (game) => !existingNames.has(game.name.trim().toLowerCase())
  );

  if (toInsert.length > 0) {
    await GameModel.insertMany(toInsert);
  }

  return toInsert.length;
}

async function runCliSeed() {
  const GameSchema = new mongoose.Schema({
    name: String,
    genre: String,
    rating: String,
    year: String,
    desc: String,
    poster: String,
    cover: String,
    gameKey: String,
    badge: String,
  });

  const GameModel =
    mongoose.models.games || mongoose.model("games", GameSchema);

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const inserted = await ensureGamesSeeded(GameModel);
    if (inserted === 0) {
      console.log("All 8 games already exist in MongoDB.");
    } else {
      console.log(`Inserted ${inserted} new games into MongoDB.`);
    }

    const totalCount = await GameModel.countDocuments();
    console.log(`Total documents in 'games' collection: ${totalCount}`);
  } catch (error) {
    console.error("Failed to seed games:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

if (require.main === module) {
  runCliSeed();
}

module.exports = { DUMMY_GAMES, ensureGamesSeeded };
