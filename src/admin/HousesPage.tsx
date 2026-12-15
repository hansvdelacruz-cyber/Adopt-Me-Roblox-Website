import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { House } from '../data/houses';
import { deleteHouse, getAdminHouses, saveHouse } from '../data/admin';
import { adminPath } from './adminPaths';

export default function HousesPage() {
	const [houses, setHouses] = useState<House[]>([]);
	const [search, setSearch] = useState('');
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [busyId, setBusyId] = useState<string | null>(null);

	async function loadHouses() {
		setErrorMessage(null);
		try {
			setHouses(await getAdminHouses());
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to load house listings.');
		} finally {
			setIsLoading(false);
		}
	}

	useEffect(() => {
		void loadHouses();
	}, []);

	const visibleHouses = useMemo(() => {
		const needle = search.trim().toLocaleLowerCase();
		return houses.filter((house) => `${house.name} ${house.category}`.toLocaleLowerCase().includes(needle));
	}, [houses, search]);

	async function toggleAvailability(house: House) {
		setBusyId(house.id);
		setErrorMessage(null);
		try {
			await saveHouse({
				name: house.name,
				description: house.description,
				price: house.price,
				price_currency: house.price_currency,
				category: house.category,
				available: !house.available,
				status: house.status,
			}, [], house.id);
			await loadHouses();
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to update availability.');
		} finally {
			setBusyId(null);
		}
	}

	async function handleDelete(house: House) {
		if (!window.confirm(`Delete "${house.name}" and its uploaded images? This cannot be undone.`)) return;
		setBusyId(house.id);
		setErrorMessage(null);
		try {
			await deleteHouse(house);
			setHouses((current) => current.filter((item) => item.id !== house.id));
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to delete this listing.');
		} finally {
			setBusyId(null);
		}
	}

	return (
		<div className="mx-auto max-w-6xl">
			<header className="flex flex-wrap items-end justify-between gap-4">
				<div>
					<p className="text-xs font-bold tracking-widest text-[#725693]">YOUR COLLECTION</p>
					<h1 className="mt-2 text-3xl font-bold">Manage houses</h1>
				</div>
				<Link to={adminPath('/houses/add')} className="rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white hover:bg-[#8F6BAF]">＋ Add a house</Link>
			</header>
			<label className="mt-6 block max-w-lg space-y-2 text-sm font-bold" htmlFor="admin-house-search">
				Search listings
				<input id="admin-house-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="House name or category" className="w-full rounded-xl border border-[#EAD8E9] bg-white px-4 py-3 font-normal" />
			</label>
			{errorMessage && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-800">{errorMessage}</p>}
			{isLoading && <p role="status" className="mt-6 text-[#76677C]">Loading listings…</p>}
			{!isLoading && !errorMessage && visibleHouses.length === 0 && <p className="mt-6 rounded-2xl bg-white p-6 text-[#76677C]">No house listings found. Add your first house to get started.</p>}
			<div className="mt-6 space-y-4">
				{visibleHouses.map((house) => (
					<article key={house.id} className="flex flex-col gap-5 rounded-2xl border border-[#EAD8E9] bg-white p-4 sm:flex-row sm:items-center">
						{house.house_images[0] ? (
							<img src={house.house_images[0].url} alt={house.house_images[0].alt_text || house.name} className="h-28 w-full rounded-xl object-cover sm:w-40" />
						) : (
							<div className="flex h-28 w-full items-center justify-center rounded-xl bg-[#EEE3F5] text-4xl text-[#A784C6] sm:w-40">⌂</div>
						)}
						<div className="min-w-0 flex-1">
							<h2 className="text-lg font-bold">{house.name}</h2>
							<p className="mt-1 text-sm text-[#76677C]">{house.category} · {house.price.toLocaleString()} {house.price_currency}</p>
							<p className="mt-2 text-xs font-bold text-[#725693]">{house.status === 'published' ? 'Published' : 'Draft'} · {house.available ? 'Available' : 'Unavailable'}</p>
						</div>
						<div className="flex flex-wrap gap-2">
							<Link to={adminPath(`/houses/${house.id}/edit`)} className="rounded-lg border border-[#EAD8E9] px-3 py-2 text-sm font-bold text-[#725693]">Edit</Link>
							<button type="button" disabled={busyId === house.id} onClick={() => void toggleAvailability(house)} className="rounded-lg border border-[#EAD8E9] px-3 py-2 text-sm font-bold text-[#725693] disabled:opacity-50">
								{house.available ? 'Mark unavailable' : 'Mark available'}
							</button>
							<button type="button" disabled={busyId === house.id} onClick={() => void handleDelete(house)} className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-700 disabled:opacity-50">Delete</button>
						</div>
					</article>
				))}
			</div>
		</div>
	);
}
