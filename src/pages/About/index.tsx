import { Link } from 'react-router-dom';
import FloatingHouses from '../../components/FloatingHouses';
import SiteLayout from '../../components/SiteLayout';

const values = [
	{
		icon: '♡',
		title: 'Made with care',
		description: 'Thoughtful spaces, sweet details, and builds with their own little story.',
		color: 'bg-[#F8DCE9] text-[#A65F86]',
	},
	{
		icon: '✿',
		title: 'Room to imagine',
		description: 'Find fresh ideas for making a tiny cottage or a grand mansion feel like yours.',
		color: 'bg-[#EEE3F5] text-[#725693]',
	},
	{
		icon: '✦',
		title: 'A kind community',
		description: 'A welcoming place to share inspiration and celebrate creative builds.',
		color: 'bg-[#E8F0E8] text-[#65806A]',
	},
];

const steps = [
	{ number: '01', title: 'Wander around', description: 'Explore the collection and discover a home that feels just right.' },
	{ number: '02', title: 'Save a favorite', description: 'Keep the builds you love together in your cart.' },
	{ number: '03', title: 'Say hello', description: 'Send a request and the owner will follow up with you.' },
];

export default function AboutPage() {
	return (
		<SiteLayout>
			<main className="mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 sm:pt-12">
				<section className="relative isolate grid items-center gap-8 overflow-hidden rounded-[32px] border border-white/80 bg-gradient-to-br from-[#F2E8FA] via-[#EEE3F5] to-[#F8DCE9] p-6 shadow-[0_24px_70px_-46px_rgba(114,86,147,0.7)] sm:p-10 lg:grid-cols-2">
					<FloatingHouses />
					<div className="relative z-10 space-y-5">
						<p className="inline-flex rounded-full bg-white/75 px-3 py-2 text-[11px] font-bold tracking-widest text-[#725693]">
							✿ OUR LITTLE STORY
						</p>
						<h1 className="max-w-xl text-4xl font-bold leading-tight sm:text-6xl">
							A little world,
							<span className="block text-[#8765A7]">made with love.</span>
						</h1>
						<p className="max-w-xl text-base leading-7 text-[#76677C]">
							Flaur Bee Houses is a cozy corner for sharing imaginative Adopt Me builds and the details that make each one feel like home.
						</p>
						<Link
							to="/houses"
							className="inline-flex rounded-[14px] bg-[#A784C6] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(114,86,147,0.8)] transition hover:-translate-y-0.5 hover:bg-[#8F6BAF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#725693]"
						>
							Explore the collection →
						</Link>
					</div>
					<div className="relative z-10 rounded-[28px] border-4 border-white/75 bg-white/60 p-2 shadow-xl">
						<img
							src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/ohufy4jr_expires_30_days.png"
							alt="A pastel house surrounded by flowers from the Flaur Bee Houses collection"
							className="aspect-[4/3] w-full rounded-[22px] object-cover"
							loading="lazy"
						/>
					</div>
				</section>

				<section className="mt-20">
					<div className="mx-auto max-w-2xl text-center">
						<p className="text-xs font-bold tracking-[0.2em] text-[#725693]">HELLO, FRIEND</p>
						<h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">A happy place for big imaginations.</h2>
						<p className="mt-4 leading-7 text-[#76677C]">
							Every build starts with a little idea. This showcase is here to celebrate the joy of decorating, creating, and sharing the spaces that make you smile.
						</p>
					</div>
					<div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{values.map((value) => (
							<article
								key={value.title}
								className="rounded-[24px] border border-[#EAD8E9] bg-white/90 p-6 shadow-[0_10px_30px_-24px_rgba(56,41,64,0.5)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_46px_-28px_rgba(114,86,147,0.4)]"
							>
								<span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${value.color}`} aria-hidden="true">
									{value.icon}
								</span>
								<h3 className="mt-5 text-lg font-bold">{value.title}</h3>
								<p className="mt-2 text-sm leading-6 text-[#76677C]">{value.description}</p>
							</article>
						))}
					</div>
				</section>

				<section className="mt-20 rounded-[30px] border border-[#EAD8E9] bg-white/80 p-6 sm:p-9">
					<div className="flex flex-wrap items-end justify-between gap-4">
						<div>
							<p className="text-xs font-bold tracking-[0.2em] text-[#725693]">YOUR LITTLE ADVENTURE</p>
							<h2 className="mt-2 text-2xl font-bold sm:text-3xl">Find a home to love</h2>
						</div>
						<span className="text-3xl text-[#A784C6]" aria-hidden="true">✿</span>
					</div>
					<div className="mt-7 grid gap-6 md:grid-cols-3">
						{steps.map((step) => (
							<div key={step.number} className="flex gap-4">
								<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1E5F2] text-xs font-bold text-[#725693]">
									{step.number}
								</span>
								<div>
									<h3 className="font-bold">{step.title}</h3>
									<p className="mt-1 text-sm leading-6 text-[#76677C]">{step.description}</p>
								</div>
							</div>
						))}
					</div>
				</section>

				<section className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-[30px] bg-gradient-to-r from-[#F8DCE9] to-[#EEE3F5] p-7 sm:p-10">
					<div>
						<p className="text-xs font-bold tracking-[0.2em] text-[#725693]">BUILT WITH HEART</p>
						<h2 className="mt-2 text-2xl font-bold">Ready to find your favorite?</h2>
						<p className="mt-2 text-sm text-[#76677C]">There is a little something for every kind of dreamer.</p>
					</div>
					<div className="flex flex-wrap gap-3">
						<Link
							to="/houses"
							className="rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#8F6BAF]"
						>
							Browse houses
						</Link>
						<Link
							to="/contact"
							className="rounded-xl border border-white/80 bg-white/60 px-5 py-3 text-sm font-bold text-[#725693] transition hover:bg-white"
						>
							Contact us
						</Link>
					</div>
				</section>
			</main>
		</SiteLayout>
	);
}
