export type GameSlug = "number-merge" | "snake-dash" | "memory-orbit" | "color-chain" | "word-spark" | "reaction-grid";

export type Game = {
	slug: GameSlug;
	title: string;
	tagline: string;
	category: string;
	difficulty: "Easy" | "Medium" | "Sharp";
	duration: string;
	accent: string;
	description: string;
	howToPlay: string[];
	tips: string[];
};

export const games: Game[] = [
	{
		slug: "number-merge",
		title: "Number Merge",
		tagline: "Slide tiles, build combos, and chase the 2048 crown.",
		category: "Puzzle",
		difficulty: "Medium",
		duration: "3-8 min",
		accent: "#15b8a6",
		description:
			"Number Merge is a compact strategy puzzle about space, timing, and tidy decisions. Push the board in four directions to merge matching tiles, open fresh lanes, and keep the grid alive as long as you can.",
		howToPlay: [
			"Use arrow keys or the on-screen controls to slide every tile.",
			"Matching numbers combine into a larger tile when they collide.",
			"The game ends when the board has no empty spaces or legal merges.",
		],
		tips: [
			"Keep your largest tile near a corner.",
			"Avoid scattering high tiles across the middle.",
			"Make small merges early so the board stays flexible.",
		],
	},
	{
		slug: "snake-dash",
		title: "Snake Dash",
		tagline: "A fast grid runner where every snack makes the route tighter.",
		category: "Arcade",
		difficulty: "Sharp",
		duration: "2-5 min",
		accent: "#f59e0b",
		description:
			"Snake Dash turns the classic snake loop into a quick reflex challenge. Steer cleanly, grab sparks, and plan a path before your own tail becomes the wall.",
		howToPlay: [
			"Use arrow keys or WASD to turn the snake.",
			"Eat the glowing food to score and grow longer.",
			"Avoid walls and your own tail.",
		],
		tips: [
			"Make wide loops before the board gets crowded.",
			"Do not reverse direction into yourself.",
			"Use the edges as planning rails, not panic zones.",
		],
	},
	{
		slug: "memory-orbit",
		title: "Memory Orbit",
		tagline: "Flip cosmic cards and match every pair with fewer moves.",
		category: "Memory",
		difficulty: "Easy",
		duration: "3-6 min",
		accent: "#8b5cf6",
		description:
			"Memory Orbit is a calm card-matching game built for focus. Reveal two cards at a time, remember their symbols, and clear the board before your move count drifts too high.",
		howToPlay: [
			"Select two cards to reveal their symbols.",
			"Matched cards stay open; unmatched cards flip back.",
			"Clear all pairs to complete the orbit.",
		],
		tips: [
			"Scan the board in rows instead of clicking randomly.",
			"Use wrong guesses as information for the next turn.",
			"Slow down after every new symbol appears.",
		],
	},
	{
		slug: "color-chain",
		title: "Color Chain",
		tagline: "Watch the pattern, repeat the glow, and stretch your streak.",
		category: "Focus",
		difficulty: "Medium",
		duration: "2-7 min",
		accent: "#ef4444",
		description:
			"Color Chain is a memory rhythm game with bright tiles and escalating patterns. Each round adds one more color to the sequence, asking you to keep the full chain alive.",
		howToPlay: [
			"Press Start to watch the color sequence.",
			"Repeat the same sequence by clicking the color pads.",
			"One mistake resets the chain.",
		],
		tips: [
			"Name colors in your head as the sequence plays.",
			"Tap at a steady rhythm.",
			"Break long chains into small groups.",
		],
	},
	{
		slug: "word-spark",
		title: "Word Spark",
		tagline: "Guess a five-letter word with clues that reward sharp deduction.",
		category: "Word",
		difficulty: "Medium",
		duration: "4-8 min",
		accent: "#2563eb",
		description:
			"Word Spark is a daily-style word puzzle with instant rounds. Guess the hidden five-letter word, read the color clues, and narrow the answer before your six attempts run out.",
		howToPlay: [
			"Type a five-letter guess and press Enter.",
			"Green letters are correct and in the right spot.",
			"Gold letters appear in the word but belong elsewhere.",
		],
		tips: [
			"Start with a word that has common vowels.",
			"Do not reuse gray letters unless you have a reason.",
			"Use your fifth guess to test uncertain positions.",
		],
	},
	{
		slug: "reaction-grid",
		title: "Reaction Grid",
		tagline: "Hit the active square before it fades and build a clean streak.",
		category: "Reflex",
		difficulty: "Sharp",
		duration: "1-3 min",
		accent: "#10b981",
		description:
			"Reaction Grid is a quick skill game for hand-eye coordination. A target appears somewhere on the board, the timer keeps pressure high, and every clean hit pushes your streak higher.",
		howToPlay: [
			"Click Start to begin a 30-second run.",
			"Tap the highlighted square as quickly as possible.",
			"Missing the target breaks your streak.",
		],
		tips: [
			"Keep your pointer near the center of the grid.",
			"Prioritize clean hits over frantic clicking.",
			"Watch the whole board, not just the previous target.",
		],
	},
];

export function getGame(slug: string) {
	return games.find((game) => game.slug === slug);
}
