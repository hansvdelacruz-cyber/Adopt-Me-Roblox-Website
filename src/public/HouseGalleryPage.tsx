import { useEffect, useMemo, useState } from 'react';
import HouseCard from '../components/HouseCard';
import SiteLayout from '../components/SiteLayout';
import { getPublishedHouses, HOUSE_CATEGORIES, type House } from '../data/houses';

export default function HouseGalleryPage() {
	const [houses, setHouses] = useState<House[]>([]);
	const [query, setQuery] = useState('');
	const [category, setCategory] = useState('All categories');
	const [availability, setAvailability] = useState('all');
	const [sort, setSort] = useState('newest');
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

	const categories = useMemo(() => {
		const predefinedCategories = new Set<string>(HOUSE_CATEGORIES);
		const additionalCategories = new Set(houses.map((house) => house.category));
		return [
			...HOUSE_CATEGORIES,
			...[...additionalCategories].filter((item) => !predefinedCategories.has(item)),
		];
	}, [houses]);
	const visibleHouses = useMemo(() => {
		const normalizedQuery = query.trim().toLocaleLowerCase();
		const filtered = houses.filter((house) => {
			const matchesQuery = !normalizedQuery
				|| `${house.name} ${house.description} ${house.category}`.toLocaleLowerCase().includes(normalizedQuery);
			const matchesCategory = category === 'All categories' || house.category === category;
			const matchesAvailability = availability === 'all'
				|| (availability === 'available' ? house.available : !house.available);
			return matchesQuery && matchesCategory && matchesAvailability;
		});
		return filtered.sort((left, right) => {
			if (sort === 'price-low') return left.price - right.price;
			if (sort === 'price-high') return right.price - left.price;
			return new Date(right.created_at).getTime() - new Date(left.created_at).getTime();
		});
	}, [availability, category, houses, query, sort]);

	return (
		<SiteLayout>
			<main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
				<header className="mb-8">
					<p className="text-xs font-bold tracking-widest text-[#725693]">THE HOUSE COLLECTION</p>
					<h1 className="mt-2 text-3xl font-bold sm:text-4xl">Browse the builds</h1>
					<p className="mt-3 text-sm text-[#76677C]">Search for a style or explore the full collection.</p>
				</header>
				<div className="mb-8 grid gap-3 rounded-2xl border border-[#EAD8E9] bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
					<label className="space-y-2 text-xs font-bold text-[#382940]" htmlFor="house-search">
						Search houses
						<input
							id="house-search"
							type="search"
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							placeholder="Name, description, or style"
							className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 text-sm font-normal outline-none focus:ring-2 focus:ring-[#A784C6]/40"
						/>
					</label>
					<label className="space-y-2 text-xs font-bold text-[#382940]" htmlFor="category-filter">
						Category
						<select id="category-filter" value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 text-sm font-normal">
							<option>All categories</option>
							{categories.map((item) => <option key={item}>{item}</option>)}
						</select>
					</label>
					<label className="space-y-2 text-xs font-bold text-[#382940]" htmlFor="availability-filter">
						Availability
						<select id="availability-filter" value={availability} onChange={(event) => setAvailability(event.target.value)} className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 text-sm font-normal">
							<option value="all">All listings</option>
							<option value="available">Available</option>
							<option value="unavailable">Not available</option>
						</select>
					</label>
					<label className="space-y-2 text-xs font-bold text-[#382940]" htmlFor="sort-houses">
						Sort by
						<select id="sort-houses" value={sort} onChange={(event) => setSort(event.target.value)} className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 text-sm font-normal">
							<option value="newest">Newest</option>
							<option value="price-low">Price: low to high</option>
							<option value="price-high">Price: high to low</option>
						</select>
					</label>
				</div>
				{isLoading && <p role="status" className="py-8 text-[#76677C]">Loading houses…</p>}
				{errorMessage && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{errorMessage}</p>}
				{!isLoading && !errorMessage && visibleHouses.length === 0 && (
					<p className="rounded-2xl bg-white p-8 text-[#76677C]">
						{houses.length ? 'No houses match those filters.' : 'No published houses yet. Please check back soon.'}
					</p>
				)}
				{visibleHouses.length > 0 && (
					<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{visibleHouses.map((house) => <HouseCard key={house.id} house={house} />)}
					</div>
				)}
			</main>
		</SiteLayout>
	);
}
