import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HouseCard from '../components/HouseCard';
import AdBanner from '../components/AdBanner';
import FloatingHouses from '../components/FloatingHouses';
import SiteLayout from '../components/SiteLayout';
import { getPublishedHouses, type House } from '../data/houses';

export default function HomePage() {
	const [houses, setHouses] = useState<House[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	useEffect(() => {
		let isActive = true;
		void getPublishedHouses()
			.then((items) => {
				if (isActive) setHouses(items);
			})
			.catch((error: unknown) => {
				if (isActive) setErrorMessage(error instanceof Error ? error.message : 'Unable to load houses.');
			})
			.finally(() => {
				if (isActive) setIsLoading(false);
			});
		return () => {
			isActive = false;
		};
	}, []);

	return (
		<SiteLayout>
			<main className="mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 sm:pt-12">
				<section className="relative isolate grid items-center gap-8 overflow-hidden rounded-[32px] border border-white/80 bg-gradient-to-br from-[#F2E8FA] via-[#EEE3F5] to-[#F8DCE9] p-7 shadow-[0_24px_70px_-46px_rgba(114,86,147,0.7)] sm:p-12 lg:grid-cols-2">
					<FloatingHouses />
					<div className="relative z-10 space-y-5">
						<p className="inline-flex rounded-full bg-white/70 px-3 py-2 text-[11px] font-bold tracking-widest text-[#725693]">
							✦ A LITTLE WORLD OF HOME
						</p>
						<h1 className="max-w-xl text-4xl font-bold leading-tight sm:text-5xl">Homes with stories.</h1>
						<p className="max-w-xl text-base leading-7 text-[#76677C]">
							Cottages, treehouses, and the details their builders are proud of. Browse the collection without needing an account.
						</p>
						<Link to="/houses" className="inline-flex rounded-[14px] bg-[#A784C6] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(114,86,147,0.8)] transition hover:-translate-y-0.5 hover:bg-[#8F6BAF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#725693]">
							Explore houses →
						</Link>
					</div>
					<div className="relative z-10 overflow-hidden rounded-[26px] border-4 border-white/70 shadow-xl">
						<img
							src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/ohufy4jr_expires_30_days.png"
							alt="A whimsical house from the Flaur Bee Houses collection"
							className="h-64 w-full object-cover transition duration-700 hover:scale-[1.03] sm:h-80"
						/>
					</div>
				</section>

				<section className="mt-14">
					<div className="mb-6 flex flex-wrap items-end justify-between gap-4">
						<div>
							<p className="text-xs font-bold tracking-widest text-[#725693]">HANDPICKED FOR YOU</p>
							<h2 className="mt-2 text-3xl font-bold">Featured houses</h2>
							<p className="mt-2 text-sm text-[#76677C]">A few special builds from our little corner of Adopt Me.</p>
						</div>
						<Link to="/houses" className="text-sm font-bold text-[#725693] hover:underline">See the full gallery →</Link>
					</div>
					{isLoading && <p role="status" className="py-8 text-[#76677C]">Loading houses…</p>}
					{errorMessage && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{errorMessage}</p>}
					{!isLoading && !errorMessage && houses.length === 0 && (
						<p className="rounded-2xl bg-white p-8 text-[#76677C]">No published houses yet. Please check back soon.</p>
					)}
					{houses.length > 0 && (
						<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
							{houses.slice(0, 3).map((house) => <HouseCard key={house.id} house={house} />)}
						</div>
					)}
				</section>

				<section aria-labelledby="promo-deals-title" className="mt-10 rounded-3xl border border-[#EAD8E9] bg-[#F8DCE9] p-6 sm:p-8">
					<p className="text-xs font-bold tracking-widest text-[#725693]">✿ BEST PART OF BUYING HOUSE FROM ME ✿</p>
					<h2 id="promo-deals-title" className="mt-2 text-2xl font-bold">Promo deals</h2>
					<div className="mt-5 grid gap-4 sm:grid-cols-2">
						<div className="rounded-2xl bg-white p-5">
							<h3 className="font-bold">Buy 2 Get 1 Random House</h3>
							<p className="mt-2 text-sm leading-6 text-[#76677C]">
								Every House Has Names, Those Without Emoji On It Are Considered buy 2 House Take 1 Free Random House.
							</p>
						</div>
						<div className="rounded-2xl bg-white p-5">
							<h3 className="font-bold">Two Emoji in House Name Bonus</h3>
							<p className="mt-2 text-sm leading-6 text-[#76677C]">
								Trade For a House Whose Name Has Exactly 2 Emoji and Get 1 Random House Free.
							</p>
						</div>
					</div>
					<p className="mt-4 text-xs leading-5 text-[#76677C]">
						Promos apply to Ride or Fly Potion trades only. The bonus house stays random and is confirmed during the in-game trade; no real-world money or cross-trading.
					</p>
				</section>

				<AdBanner />

				<section className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#F8DCE9] p-7 sm:p-10">
					<div>
						<p className="text-xs font-bold tracking-widest text-[#725693]">BUILT WITH HEART ✿</p>
						<h2 className="mt-3 text-2xl font-bold">A cozy community for creative minds</h2>
						<p className="mt-2 text-sm text-[#76677C]">Come explore these homes and find inspiration.</p>
					</div>
					<div className="flex flex-wrap gap-3">
						<Link to="/contact" className="rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white hover:bg-[#8F6BAF]">Send a message</Link>
					</div>
				</section>
			</main>
		</SiteLayout>
	);
}
