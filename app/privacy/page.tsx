export const metadata = {
	title: "Privacy Policy",
	description: "Read the Flexora Games privacy policy.",
};

export default function PrivacyPage() {
	return (
		<section className="mx-auto w-[min(1180px,calc(100%-36px))] py-16">
			<div className="rounded-3xl border border-cyan-300/15 bg-white/[0.06] p-6 shadow-[0_18px_70px_rgba(0,0,0,0.24)] backdrop-blur md:p-10">
				<p className="text-xs font-extrabold uppercase tracking-normal text-brand">Privacy</p>
				<h1 className="mt-2 text-4xl font-black leading-none text-white sm:text-5xl">Privacy Policy</h1>
				<p className="mt-5 text-base leading-8 text-cyan-100/65 sm:text-lg">
					Flexora Games is designed to be playable without creating an account. The games currently run in
					your browser and do not require you to submit personal information.
				</p>
				<h2 className="mt-8 text-2xl font-black text-white">Information we may collect</h2>
				<p className="mt-3 text-base leading-8 text-cyan-100/65 sm:text-lg">
					We may use standard analytics, hosting logs, and performance tools to understand traffic, page
					performance, browser type, device type, and general usage patterns. These tools help us improve the
					games and fix technical problems.
				</p>
				<h2 className="mt-8 text-2xl font-black text-white">Advertising</h2>
				<p className="mt-3 text-base leading-8 text-cyan-100/65 sm:text-lg">
					If advertising is added in the future, advertising partners may use cookies or similar technologies
					to serve and measure ads according to their own policies and applicable law.
				</p>
				<h2 className="mt-8 text-2xl font-black text-white">Contact</h2>
				<p className="mt-3 text-base leading-8 text-cyan-100/65 sm:text-lg">
					Questions about this policy can be sent to contact@flexoragames.com.
				</p>
			</div>
		</section>
	);
}
