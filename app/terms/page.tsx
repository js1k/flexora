export const metadata = {
	title: "Terms",
	description: "Read the Flexora Games terms of use.",
};

export default function TermsPage() {
	return (
		<section className="mx-auto w-[min(1180px,calc(100%-36px))] py-16">
			<div className="rounded-3xl border border-cyan-300/15 bg-white/[0.06] p-6 shadow-[0_18px_70px_rgba(0,0,0,0.24)] backdrop-blur md:p-10">
				<p className="text-xs font-extrabold uppercase tracking-normal text-brand">Terms</p>
				<h1 className="mt-2 text-4xl font-black leading-none text-white sm:text-5xl">Terms of Use</h1>
				<p className="mt-5 text-base leading-8 text-cyan-100/65 sm:text-lg">
					By using Flexora Games, you agree to use the site for personal, lawful, and non-commercial play
					unless a separate written agreement says otherwise.
				</p>
				<h2 className="mt-8 text-2xl font-black text-white">Game availability</h2>
				<p className="mt-3 text-base leading-8 text-cyan-100/65 sm:text-lg">
					We may update, remove, or change games and site features as the library grows. Scores and game
					states may reset when pages are refreshed or updated.
				</p>
				<h2 className="mt-8 text-2xl font-black text-white">Acceptable use</h2>
				<p className="mt-3 text-base leading-8 text-cyan-100/65 sm:text-lg">
					Do not attempt to disrupt the site, abuse game systems, copy site content for redistribution, or use
					automated traffic in a way that harms other players or site operations.
				</p>
			</div>
		</section>
	);
}
