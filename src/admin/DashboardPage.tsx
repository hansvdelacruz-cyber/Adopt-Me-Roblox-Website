import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ShopAvailabilityControl from './ShopAvailabilityControl';
import { getAdminCounts } from '../data/admin';
import { adminPath } from './adminPaths';

type Counts = { houses: number; unreadMessages: number };

export default function DashboardPage() {
	const [counts, setCounts] = useState<Counts | null>(null);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	useEffect(() => {
		let isActive = true;
		void getAdminCounts()
			.then((result) => {
				if (isActive) setCounts(result);
			})
			.catch((error: unknown) => {
				if (isActive) setErrorMessage(error instanceof Error ? error.message : 'Unable to load dashboard data.');
			});
		return () => {
			isActive = false;
		};
	}, []);

	return (
		<div className="mx-auto max-w-6xl">
			<header className="flex flex-wrap items-end justify-between gap-4">
				<div>
					<p className="text-xs font-bold tracking-widest text-[#725693]">PRIVATE CREATOR STUDIO</p>
					<h1 className="mt-2 text-3xl font-bold">Your little world today ✿</h1>
					<p className="mt-2 text-sm text-[#76677C]">Manage public listings and community messages.</p>
				</div>
				<Link to={adminPath('/houses/add')} className="rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white hover:bg-[#8F6BAF]">＋ Add a house</Link>
			</header>
			{errorMessage && <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-800">{errorMessage}</p>}
			{!counts && !errorMessage && <p role="status" className="mt-8 text-[#76677C]">Loading your dashboard…</p>}
			{counts && (
				<div className="mt-8 grid gap-4 sm:grid-cols-2">
					{[
						{ label: 'HOUSE LISTINGS', value: counts.houses, to: adminPath('/houses') },
						{ label: 'UNREAD MESSAGES', value: counts.unreadMessages, to: adminPath('/messages') },
					].map((item) => (
						<Link key={item.label} to={item.to} className="rounded-2xl border border-[#EAD8E9] bg-white p-6 hover:border-[#A784C6]">
							<p className="text-[10px] font-bold tracking-widest text-[#76677C]">{item.label}</p>
							<p className="mt-3 text-3xl font-bold">{item.value}</p>
						</Link>
					))}
				</div>
			)}
			<section className="mt-8 rounded-3xl bg-[#EEE3F5] p-7">
				<h2 className="text-xl font-bold">A gentle reminder</h2>
				<p className="mt-2 max-w-2xl text-sm leading-6 text-[#76677C]">Only published houses are visible to visitors. Messages are private and only you can view them.</p>
			</section>
			<ShopAvailabilityControl />
		</div>
	);
}
