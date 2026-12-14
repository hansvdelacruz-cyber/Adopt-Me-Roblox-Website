import { Link } from 'react-router-dom';
import SiteLayout from '../components/SiteLayout';

const guidelines = [
	{
		title: 'In-game trades only',
		detail: 'Listings and requests are for Adopt Me in-game items only. No real-world money, off-site payments, or cross-trading with other games.',
	},
	{
		title: 'Never go first or send items separately',
		detail: 'If you agree to trade, use the official in-game trading feature for the whole exchange. Both players should check the final offer before confirming. Cancel if anything changes or feels wrong.',
	},
	{
		title: 'Keep your account private',
		detail: 'Never share your Roblox password, login or verification codes, or account cookies. Do not follow unfamiliar links to “verify” a trade.',
	},
	{
		title: 'A request is not a purchase or reservation',
		detail: 'Sending a request only contacts the site owner. It does not complete a trade, reserve a listing, or guarantee that a trade will happen. Availability can change.',
	},
];

export default function TradingSafetyPage() {
	return (
		<SiteLayout>
			<main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
				<header className="rounded-[30px] bg-gradient-to-br from-[#F2E8FA] to-[#F8DCE9] p-7 sm:p-10">
					<p className="text-xs font-bold tracking-[0.2em] text-[#725693]">PLAY FAIR, STAY SAFE</p>
					<h1 className="mt-3 text-3xl font-bold sm:text-5xl">Trading safety guidelines</h1>
					<p className="mt-4 max-w-2xl leading-7 text-[#76677C]">
						A few simple rules help keep trades clear and fair. Please read these before sending a trade request.
					</p>
				</header>

				<section className="mt-8 rounded-[28px] border border-[#EAD8E9] bg-white p-6 sm:p-9">
					<ol className="space-y-6">
						{guidelines.map((guideline, index) => (
							<li key={guideline.title} className="flex gap-4">
								<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1E5F2] text-xs font-bold text-[#725693]">
									{String(index + 1).padStart(2, '0')}
								</span>
								<div>
									<h2 className="font-bold">{guideline.title}</h2>
									<p className="mt-1 text-sm leading-6 text-[#76677C]">{guideline.detail}</p>
								</div>
							</li>
						))}
					</ol>

					<div className="mt-8 rounded-2xl bg-[#F9F1F8] p-5">
						<h2 className="font-bold text-[#725693]">What this website does</h2>
						<p className="mt-2 text-sm leading-6 text-[#76677C]">
							Flaur Bee Houses is an independent fan showcase. Trade requests are sent privately to the site owner for follow-up; this website does not take payments or complete in-game trades. It is not affiliated with or endorsed by Roblox or Adopt Me, and it cannot guarantee or reverse trades.
						</p>
					</div>
					<p className="mt-6 text-sm leading-6 text-[#76677C]">
						If someone asks you to pay real money, cross-trade, go first, or share account details, do not continue. You can <Link to="/contact" className="font-bold text-[#725693] underline underline-offset-2">contact the site owner</Link> about a listing.
					</p>
				</section>

				<div className="mt-7 flex flex-wrap gap-3">
					<Link to="/houses" className="rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#8F6BAF]">
						Explore houses
					</Link>
					<Link to="/contact" className="rounded-xl border border-[#EAD8E9] bg-white px-5 py-3 text-sm font-bold text-[#725693] transition hover:bg-[#F9F1F8]">
						Contact the owner
					</Link>
				</div>
			</main>
		</SiteLayout>
	);
}
