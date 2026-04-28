"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { GameSlug } from "@/data/games";

type GameShellProps = {
	slug: GameSlug;
	title: string;
};

type Direction = "up" | "down" | "left" | "right";

const WORDS = ["spark", "orbit", "brave", "plant", "crisp", "flame", "sound"];
const INITIAL_MERGE_BOARD = [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4];
const buttonPrimaryClass =
	"inline-flex min-h-11 items-center justify-center rounded-full border border-white bg-white px-5 font-black text-slate-950 shadow-sm transition hover:bg-teal-100";
const iconButtonClass =
	"min-h-11 rounded-full border border-white/10 bg-white/10 px-3 font-black text-white transition hover:bg-white hover:text-slate-950";
const widgetClass = "grid justify-items-center gap-5";
const squareBoardClass = "grid aspect-square w-full max-w-[520px] gap-2.5";

export function GameShell({ slug, title }: GameShellProps) {
	return (
		<section
			className="rounded-3xl border border-slate-800 bg-slate-950 p-4 text-white shadow-[0_24px_80px_rgba(15,23,42,0.28)] sm:p-6 lg:p-7"
			aria-label={`${title} game area`}
		>
			{slug === "number-merge" && <NumberMerge />}
			{slug === "snake-dash" && <SnakeDash />}
			{slug === "memory-orbit" && <MemoryOrbit />}
			{slug === "color-chain" && <ColorChain />}
			{slug === "word-spark" && <WordSpark />}
			{slug === "reaction-grid" && <ReactionGrid />}
		</section>
	);
}

function NumberMerge() {
	const createBoard = useCallback(() => addTile(addTile(Array(16).fill(0) as number[])), []);
	const [board, setBoard] = useState<number[]>(INITIAL_MERGE_BOARD);
	const [score, setScore] = useState(0);
	const [status, setStatus] = useState("Use arrow keys or buttons to merge tiles.");

	const move = useCallback((direction: Direction) => {
		setBoard((current) => {
			const { next, gained, changed } = slideBoard(current, direction);
			if (!changed) {
				setStatus("No tiles moved. Try another direction.");
				return current;
			}
			setScore((value) => value + gained);
			const withNewTile = addTile(next);
			setStatus(hasMoves(withNewTile) ? `+${gained || 0} points` : "Game over. No moves remain.");
			return withNewTile;
		});
	}, []);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			const keys: Record<string, Direction> = {
				ArrowUp: "up",
				ArrowDown: "down",
				ArrowLeft: "left",
				ArrowRight: "right",
			};
			const direction = keys[event.key];
			if (direction) {
				event.preventDefault();
				move(direction);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [move]);

	return (
		<div className={widgetClass}>
			<GameToolbar
				score={score}
				status={status}
				onReset={() => {
					setBoard(createBoard());
					setScore(0);
					setStatus("Fresh board. Build a corner strategy.");
				}}
			/>
			<div className={`${squareBoardClass} grid-cols-4 rounded-3xl bg-white/10 p-2.5 ring-1 ring-white/10`}>
				{board.map((value, index) => (
					<div
						className={mergeTileClass(value)}
						key={`${index}-${value}`}
					>
						{value || ""}
					</div>
				))}
			</div>
			<DirectionalPad onMove={move} />
		</div>
	);
}

function SnakeDash() {
	const size = 14;
	const [snake, setSnake] = useState([{ x: 6, y: 6 }]);
	const [food, setFood] = useState({ x: 10, y: 8 });
	const [direction, setDirection] = useState<Direction>("right");
	const [running, setRunning] = useState(false);
	const [score, setScore] = useState(0);
	const [status, setStatus] = useState("Press Start, then steer with arrows or WASD.");

	const reset = useCallback(() => {
		setSnake([{ x: 6, y: 6 }]);
		setFood({ x: 10, y: 8 });
		setDirection("right");
		setScore(0);
		setRunning(true);
		setStatus("Run started.");
	}, []);

	const turn = useCallback((next: Direction) => {
		setDirection((current) => {
			if (
				(current === "up" && next === "down") ||
				(current === "down" && next === "up") ||
				(current === "left" && next === "right") ||
				(current === "right" && next === "left")
			) {
				return current;
			}
			return next;
		});
	}, []);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			const keys: Record<string, Direction> = {
				ArrowUp: "up",
				w: "up",
				W: "up",
				ArrowDown: "down",
				s: "down",
				S: "down",
				ArrowLeft: "left",
				a: "left",
				A: "left",
				ArrowRight: "right",
				d: "right",
				D: "right",
			};
			const next = keys[event.key];
			if (next) {
				event.preventDefault();
				turn(next);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [turn]);

	useEffect(() => {
		if (!running) {
			return;
		}
		const timer = window.setInterval(() => {
			setSnake((current) => {
				const head = current[0];
				const nextHead = {
					x: head.x + (direction === "right" ? 1 : direction === "left" ? -1 : 0),
					y: head.y + (direction === "down" ? 1 : direction === "up" ? -1 : 0),
				};
				const hitWall = nextHead.x < 0 || nextHead.y < 0 || nextHead.x >= size || nextHead.y >= size;
				const hitSelf = current.some((cell) => cell.x === nextHead.x && cell.y === nextHead.y);

				if (hitWall || hitSelf) {
					setRunning(false);
					setStatus("Crash. Start again and give yourself wider turns.");
					return current;
				}

				const ate = nextHead.x === food.x && nextHead.y === food.y;
				const nextSnake = [nextHead, ...current];
				if (!ate) {
					nextSnake.pop();
				} else {
					setScore((value) => value + 10);
					setFood(randomFreeCell(nextSnake, size));
					setStatus("Snack collected.");
				}
				return nextSnake;
			});
		}, 150);

		return () => window.clearInterval(timer);
	}, [direction, food, running]);

	return (
		<div className={widgetClass}>
			<GameToolbar
				score={score}
				status={status}
				onReset={reset}
				resetLabel={running ? "Restart" : "Start"}
			/>
			<div
				className="grid aspect-square w-full max-w-[540px] gap-[3px] rounded-3xl bg-black/30 p-2 ring-1 ring-white/10"
				style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
			>
				{Array.from({ length: size * size }, (_, index) => {
					const x = index % size;
					const y = Math.floor(index / size);
					const isHead = snake[0].x === x && snake[0].y === y;
					const isBody = snake.some((cell) => cell.x === x && cell.y === y);
					const isFood = food.x === x && food.y === y;
					return (
						<div
							className={snakeCellClass(isHead, isBody, isFood)}
							key={index}
						/>
					);
				})}
			</div>
			<DirectionalPad onMove={turn} />
		</div>
	);
}

function MemoryOrbit() {
	const symbols = useMemo(() => ["Sun", "Moon", "Star", "Comet", "Nova", "Ring", "Flux", "Ion"], []);
	const [cards, setCards] = useState(() => shuffle([...symbols, ...symbols]));
	const [open, setOpen] = useState<number[]>([]);
	const [matched, setMatched] = useState<number[]>([]);
	const [moves, setMoves] = useState(0);

	const pick = (index: number) => {
		if (open.length === 2 || open.includes(index) || matched.includes(index)) {
			return;
		}
		const nextOpen = [...open, index];
		setOpen(nextOpen);
		if (nextOpen.length === 2) {
			setMoves((value) => value + 1);
			if (cards[nextOpen[0]] === cards[nextOpen[1]]) {
				window.setTimeout(() => {
					setMatched((value) => [...value, ...nextOpen]);
					setOpen([]);
				}, 350);
			} else {
				window.setTimeout(() => setOpen([]), 700);
			}
		}
	};

	return (
		<div className={widgetClass}>
			<GameToolbar
				score={moves}
				scoreLabel="Moves"
				status={matched.length === cards.length ? "Orbit cleared." : "Find every matching pair."}
				onReset={() => {
					setCards(shuffle([...symbols, ...symbols]));
					setOpen([]);
					setMatched([]);
					setMoves(0);
				}}
			/>
			<div className={`${squareBoardClass} grid-cols-4`}>
				{cards.map((card, index) => {
					const visible = open.includes(index) || matched.includes(index);
					return (
						<button
							className={memoryCardClass(visible)}
							key={`${card}-${index}`}
							onClick={() => pick(index)}
						>
							{visible ? card : ""}
						</button>
					);
				})}
			</div>
		</div>
	);
}

function ColorChain() {
	const colors = ["red", "blue", "green", "gold"] as const;
	const [sequence, setSequence] = useState<string[]>([]);
	const [input, setInput] = useState<string[]>([]);
	const [active, setActive] = useState<string | null>(null);
	const [playing, setPlaying] = useState(false);
	const [status, setStatus] = useState("Start a chain and repeat the colors.");

	const playSequence = useCallback((items: string[]) => {
		setPlaying(true);
		items.forEach((color, index) => {
			window.setTimeout(() => setActive(color), index * 520);
			window.setTimeout(() => setActive(null), index * 520 + 300);
		});
		window.setTimeout(
			() => {
				setPlaying(false);
				setStatus("Your turn.");
			},
			items.length * 520 + 100,
		);
	}, []);

	const start = () => {
		const first = [colors[Math.floor(Math.random() * colors.length)]];
		setSequence(first);
		setInput([]);
		setStatus("Watch the chain.");
		playSequence(first);
	};

	const press = (color: string) => {
		if (playing || sequence.length === 0) {
			return;
		}
		const nextInput = [...input, color];
		setInput(nextInput);
		if (sequence[nextInput.length - 1] !== color) {
			setStatus("Chain broke. Start again.");
			setSequence([]);
			setInput([]);
			return;
		}
		if (nextInput.length === sequence.length) {
			const nextSequence = [...sequence, colors[Math.floor(Math.random() * colors.length)]];
			setSequence(nextSequence);
			setInput([]);
			setStatus("Good. Watch the next chain.");
			window.setTimeout(() => playSequence(nextSequence), 500);
		}
	};

	return (
		<div className={widgetClass}>
			<GameToolbar
				score={sequence.length}
				scoreLabel="Level"
				status={status}
				onReset={start}
				resetLabel="Start"
			/>
			<div className="grid grid-cols-2 gap-3.5">
				{colors.map((color) => (
					<button
						className={colorPadClass(color, active === color)}
						key={color}
						onClick={() => press(color)}
						aria-label={`${color} pad`}
					/>
				))}
			</div>
		</div>
	);
}

function WordSpark() {
	const [target, setTarget] = useState(() => WORDS[Math.floor(Math.random() * WORDS.length)]);
	const [guess, setGuess] = useState("");
	const [rows, setRows] = useState<string[]>([]);
	const [status, setStatus] = useState("Guess the hidden five-letter word.");

	const submit = () => {
		const normalized = guess.toLowerCase();
		if (!/^[a-z]{5}$/.test(normalized)) {
			setStatus("Enter exactly five letters.");
			return;
		}
		const nextRows = [...rows, normalized];
		setRows(nextRows);
		setGuess("");
		if (normalized === target) {
			setStatus("Solved. Bright word work.");
		} else if (nextRows.length >= 6) {
			setStatus(`Out of guesses. The word was ${target.toUpperCase()}.`);
		} else {
			setStatus("Clues added. Try again.");
		}
	};

	const reset = () => {
		setTarget(WORDS[Math.floor(Math.random() * WORDS.length)]);
		setGuess("");
		setRows([]);
		setStatus("New word ready.");
	};

	return (
		<div className={widgetClass}>
			<GameToolbar
				score={rows.length}
				scoreLabel="Guesses"
				status={status}
				onReset={reset}
			/>
			<div className="grid gap-2">
				{Array.from({ length: 6 }, (_, rowIndex) => {
					const word = rows[rowIndex] || (rowIndex === rows.length ? guess : "");
					return (
						<div
							className="grid grid-cols-5 gap-2"
							key={rowIndex}
						>
							{Array.from({ length: 5 }, (_, letterIndex) => {
								const letter = word[letterIndex] || "";
								const submitted = Boolean(rows[rowIndex]);
								const state = submitted ? letterState(letter, letterIndex, target) : "";
								return (
									<span
										className={wordCellClass(state)}
										key={letterIndex}
									>
										{letter.toUpperCase()}
									</span>
								);
							})}
						</div>
					);
				})}
			</div>
			<form
				className="flex flex-wrap justify-center gap-2.5"
				onSubmit={(event) => {
					event.preventDefault();
					submit();
				}}
			>
				<input
					maxLength={5}
					value={guess}
					onChange={(event) => setGuess(event.target.value.replace(/[^a-zA-Z]/g, "").slice(0, 5))}
					placeholder="SPARK"
					aria-label="Five letter guess"
				className="min-h-11 w-36 rounded-full border border-white/10 bg-white px-4 text-slate-950 uppercase disabled:bg-slate-200"
					disabled={rows.includes(target) || rows.length >= 6}
				/>
				<button
					className={buttonPrimaryClass}
					type="submit"
				>
					Enter
				</button>
			</form>
		</div>
	);
}

function ReactionGrid() {
	const [target, setTarget] = useState(12);
	const [score, setScore] = useState(0);
	const [streak, setStreak] = useState(0);
	const [time, setTime] = useState(30);
	const [running, setRunning] = useState(false);
	const [status, setStatus] = useState("Start a 30-second run.");

	const start = () => {
		setScore(0);
		setStreak(0);
		setTime(30);
		setTarget(Math.floor(Math.random() * 25));
		setRunning(true);
		setStatus("Hit the bright square.");
	};

	useEffect(() => {
		if (!running) {
			return;
		}
		const timer = window.setInterval(() => {
			setTime((value) => {
				if (value <= 1) {
					setRunning(false);
					setStatus("Time. Start again for a cleaner streak.");
					return 0;
				}
				return value - 1;
			});
		}, 1000);
		return () => window.clearInterval(timer);
	}, [running]);

	const hit = (index: number) => {
		if (!running) {
			return;
		}
		if (index === target) {
			setScore((value) => value + 1);
			setStreak((value) => value + 1);
			setTarget(Math.floor(Math.random() * 25));
			setStatus("Hit.");
		} else {
			setStreak(0);
			setStatus("Miss. Streak reset.");
		}
	};

	return (
		<div className={widgetClass}>
			<GameToolbar
				score={score}
				status={`${status} ${time}s left. Streak ${streak}.`}
				onReset={start}
				resetLabel="Start"
			/>
			<div className={`${squareBoardClass} grid-cols-5`}>
				{Array.from({ length: 25 }, (_, index) => (
					<button
						className={reactionCellClass(index === target && running)}
						key={index}
						onClick={() => hit(index)}
						aria-label={index === target ? "Active target" : "Inactive square"}
					/>
				))}
			</div>
		</div>
	);
}

function GameToolbar({
	score,
	status,
	onReset,
	resetLabel = "Restart",
	scoreLabel = "Score",
}: {
	score: number;
	status: string;
	onReset: () => void;
	resetLabel?: string;
	scoreLabel?: string;
}) {
	return (
		<div className="grid w-full grid-cols-1 items-center gap-3.5 rounded-3xl bg-white/[0.06] p-3 ring-1 ring-white/10 sm:grid-cols-[auto_1fr_auto]">
			<div className="grid min-w-24 rounded-2xl bg-white px-4 py-3 text-slate-950">
				<span className="text-xs font-black uppercase text-slate-500">{scoreLabel}</span>
				<strong className="text-2xl">{score}</strong>
			</div>
			<p className="m-0 leading-7 text-slate-300">{status}</p>
			<button
				className={buttonPrimaryClass}
				onClick={onReset}
				type="button"
			>
				{resetLabel}
			</button>
		</div>
	);
}

function DirectionalPad({ onMove }: { onMove: (direction: Direction) => void }) {
	return (
		<div
			className="grid w-full max-w-[520px] grid-cols-2 gap-2 sm:grid-cols-4"
			aria-label="Directional controls"
		>
			<button
				className={iconButtonClass}
				onClick={() => onMove("up")}
				aria-label="Move up"
			>
				Up
			</button>
			<button
				className={iconButtonClass}
				onClick={() => onMove("left")}
				aria-label="Move left"
			>
				Left
			</button>
			<button
				className={iconButtonClass}
				onClick={() => onMove("down")}
				aria-label="Move down"
			>
				Down
			</button>
			<button
				className={iconButtonClass}
				onClick={() => onMove("right")}
				aria-label="Move right"
			>
				Right
			</button>
		</div>
	);
}

function mergeTileClass(value: number) {
	const base = "grid place-items-center rounded-2xl text-xl font-black text-slate-900 shadow-sm sm:text-3xl";
	const colors: Record<number, string> = {
		0: "bg-white/10",
		2: "bg-sky-100",
		4: "bg-sky-100",
		8: "bg-sky-400 text-white",
		16: "bg-sky-400 text-white",
		32: "bg-brand text-white",
		64: "bg-brand text-white",
		128: "bg-amber-500 text-white",
		256: "bg-amber-500 text-white",
		512: "bg-amber-500 text-white",
		1024: "bg-red-500 text-white",
		2048: "bg-red-500 text-white",
	};

	return `${base} ${colors[value] || "bg-red-600 text-white"}`;
}

function snakeCellClass(isHead: boolean, isBody: boolean, isFood: boolean) {
	if (isHead) {
		return "rounded bg-amber-500";
	}
	if (isBody) {
		return "rounded bg-teal-500";
	}
	if (isFood) {
		return "rounded bg-red-500";
	}
	return "rounded bg-white/10";
}

function memoryCardClass(visible: boolean) {
	return visible
		? "min-h-11 rounded-2xl border border-teal-200 bg-teal-100 px-1 text-sm font-black text-slate-900 shadow-sm transition sm:text-base"
		: "min-h-11 rounded-2xl border border-white/10 bg-white/10 px-1 text-sm font-black text-white transition hover:bg-white/20 sm:text-base";
}

function colorPadClass(color: string, lit: boolean) {
	const colors: Record<string, string> = {
		red: "bg-red-500",
		blue: "bg-blue-600",
		green: "bg-green-600",
		gold: "bg-amber-500",
	};

	return [
		"aspect-square w-[min(42vw,220px)] min-w-32 rounded-3xl border-0 opacity-85 shadow-lg transition hover:opacity-100",
		colors[color],
		lit ? "scale-105 opacity-100 brightness-110" : "",
	].join(" ");
}

function wordCellClass(state: string) {
	const states: Record<string, string> = {
		correct: "border-green-600 bg-green-600 text-white",
		present: "border-amber-600 bg-amber-600 text-white",
		absent: "border-slate-500 bg-slate-500 text-white",
	};

	return [
		"grid aspect-square h-12 w-12 place-items-center rounded-2xl border-2 border-white/10 bg-white font-black text-slate-950 sm:h-14 sm:w-14",
		states[state] || "",
	].join(" ");
}

function reactionCellClass(active: boolean) {
	return active
		? "min-h-11 rounded-2xl border border-teal-200 bg-teal-300 shadow-[0_0_0_5px_rgba(45,212,191,0.25)]"
		: "min-h-11 rounded-2xl border border-white/10 bg-white/10 transition hover:bg-white/20";
}

function addTile(board: number[]) {
	const empty = board.map((value, index) => (value === 0 ? index : -1)).filter((index) => index >= 0);
	if (empty.length === 0) {
		return board;
	}
	const next = [...board];
	const index = empty[Math.floor(Math.random() * empty.length)];
	next[index] = Math.random() > 0.88 ? 4 : 2;
	return next;
}

function slideBoard(board: number[], direction: Direction) {
	const next = Array(16).fill(0) as number[];
	let gained = 0;

	for (let line = 0; line < 4; line += 1) {
		const indexes = getLineIndexes(line, direction);
		const values = indexes.map((index) => board[index]).filter(Boolean);
		const merged: number[] = [];
		for (let index = 0; index < values.length; index += 1) {
			if (values[index] === values[index + 1]) {
				const value = values[index] * 2;
				merged.push(value);
				gained += value;
				index += 1;
			} else {
				merged.push(values[index]);
			}
		}
		indexes.forEach((boardIndex, itemIndex) => {
			next[boardIndex] = merged[itemIndex] || 0;
		});
	}

	return {
		next,
		gained,
		changed: next.some((value, index) => value !== board[index]),
	};
}

function getLineIndexes(line: number, direction: Direction) {
	const indexes = Array.from({ length: 4 }, (_, index) => index);
	if (direction === "left") {
		return indexes.map((index) => line * 4 + index);
	}
	if (direction === "right") {
		return indexes.map((index) => line * 4 + (3 - index));
	}
	if (direction === "up") {
		return indexes.map((index) => index * 4 + line);
	}
	return indexes.map((index) => (3 - index) * 4 + line);
}

function hasMoves(board: number[]) {
	return (
		board.some((value) => value === 0) ||
		["up", "down", "left", "right"].some((direction) => slideBoard(board, direction as Direction).changed)
	);
}

function randomFreeCell(occupied: { x: number; y: number }[], size: number) {
	const free = [];
	for (let y = 0; y < size; y += 1) {
		for (let x = 0; x < size; x += 1) {
			if (!occupied.some((cell) => cell.x === x && cell.y === y)) {
				free.push({ x, y });
			}
		}
	}
	return free[Math.floor(Math.random() * free.length)] || { x: 0, y: 0 };
}

function shuffle<T>(items: T[]) {
	const next = [...items];
	for (let index = next.length - 1; index > 0; index -= 1) {
		const swapIndex = Math.floor(Math.random() * (index + 1));
		[next[index], next[swapIndex]] = [next[swapIndex], next[index]];
	}
	return next;
}

function letterState(letter: string, index: number, target: string) {
	if (letter === target[index]) {
		return "correct";
	}
	if (target.includes(letter)) {
		return "present";
	}
	return "absent";
}
