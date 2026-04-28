export const metadata = {
	title: "About",
	description:
		"Learn about Flexora Games, a small browser game site focused on fast, original, lightweight web games.",
};

export default function AboutPage() {
	return (
		<section className="mx-auto w-[min(1180px,calc(100%-36px))] py-16">
			<div className="rounded-3xl border border-cyan-300/15 bg-white/[0.06] p-6 shadow-[0_18px_70px_rgba(0,0,0,0.24)] backdrop-blur md:p-10">
				<p className="text-xs font-extrabold uppercase tracking-normal text-brand">About</p>
				<h1 className="mt-2 text-4xl font-black leading-none text-white sm:text-5xl">
					Small games, fast play, clean pages.
				</h1>
				<p className="mt-5 text-base leading-8 text-cyan-100/65 sm:text-lg">
					Flexora Games is a browser game collection built around quick sessions and original lightweight
					gameplay. The site focuses on games that load fast, explain themselves clearly, and work well on
					desktop and mobile browsers.
				</p>
				<p className="mt-4 text-base leading-8 text-cyan-100/65 sm:text-lg">
					Our goal is to grow into a useful game library with puzzle, arcade, memory, word, and reflex games
					that players can enjoy without accounts, installs, or confusing navigation.
				</p>
			</div>
		</section>
	);
}
