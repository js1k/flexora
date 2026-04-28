export const metadata = {
	title: "Contact",
	description: "Contact Flexora Games for feedback, game ideas, and site questions.",
};

export default function ContactPage() {
	return (
		<section className="mx-auto w-[min(1180px,calc(100%-36px))] py-16">
			<div className="rounded-3xl border border-cyan-300/15 bg-white/[0.06] p-6 shadow-[0_18px_70px_rgba(0,0,0,0.24)] backdrop-blur md:p-10">
				<p className="text-xs font-extrabold uppercase tracking-normal text-brand">Contact</p>
				<h1 className="mt-2 text-4xl font-black leading-none text-white sm:text-5xl">Contact Flexora Games</h1>
				<p className="mt-5 text-base leading-8 text-cyan-100/65 sm:text-lg">
					For feedback, game ideas, partnership questions, or site issues, reach the Flexora Games team at
					contact@flexoragames.com.
				</p>
				<p className="mt-4 text-base leading-8 text-cyan-100/65 sm:text-lg">
					If you are reporting a bug, include the game name, your device, browser, and what happened before
					the issue appeared.
				</p>
			</div>
		</section>
	);
}
