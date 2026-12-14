import { useEffect, useState, type FormEvent } from 'react';
import { getShopSettings, saveShopSettings, type ShopStatus } from '../data/shop';

const defaultStatusNotes: Record<ShopStatus, string> = {
	online: 'Online & Ready to Trade',
	building: 'Currently Building',
	offline: 'Currently Offline',
};

function isShopStatus(value: string): value is ShopStatus {
	return value === 'online' || value === 'building' || value === 'offline';
}

export default function ShopAvailabilityControl() {
	const [status, setStatus] = useState<ShopStatus>('offline');
	const [statusNote, setStatusNote] = useState(defaultStatusNotes.offline);
	const [isLoading, setIsLoading] = useState(true);
	const [isSaving, setIsSaving] = useState(false);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [successMessage, setSuccessMessage] = useState<string | null>(null);

	useEffect(() => {
		let isActive = true;
		void getShopSettings()
			.then((settings) => {
				if (!isActive) return;
				setStatus(settings.status);
				setStatusNote(settings.status_note);
			})
			.catch((error: unknown) => {
				if (isActive) setErrorMessage(error instanceof Error ? error.message : 'Unable to load shop availability.');
			})
			.finally(() => {
				if (isActive) setIsLoading(false);
			});
		return () => {
			isActive = false;
		};
	}, []);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setErrorMessage(null);
		setSuccessMessage(null);
		setIsSaving(true);
		try {
			const settings = await saveShopSettings(status, statusNote);
			setStatus(settings.status);
			setStatusNote(settings.status_note);
			setSuccessMessage('Shop availability updated.');
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to update shop availability.');
		} finally {
			setIsSaving(false);
		}
	}

	return (
		<section className="mt-8 rounded-3xl border border-[#EAD8E9] bg-white p-6 sm:p-7">
			<header>
				<h2 className="text-xl font-bold">Shop availability</h2>
				<p className="mt-2 text-sm text-[#76677C]">Update the status visitors see in the site header.</p>
			</header>
			{isLoading ? (
				<p role="status" className="mt-5 text-sm text-[#76677C]">Loading shop settings…</p>
			) : (
				<form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
					<label className="space-y-2 text-sm font-bold" htmlFor="shop-status">
						Status
						<select
							id="shop-status"
							value={status}
							onChange={(event) => {
								const { value } = event.target;
								if (!isShopStatus(value)) return;
								const nextStatus = value;
								setStatus(nextStatus);
								setStatusNote((current) => current === defaultStatusNotes[status]
									? defaultStatusNotes[nextStatus]
									: current);
							}}
							className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal"
						>
							<option value="online">Online</option>
							<option value="building">Building</option>
							<option value="offline">Offline</option>
						</select>
					</label>
					<label className="space-y-2 text-sm font-bold" htmlFor="shop-status-note">
						Status note
						<input
							id="shop-status-note"
							required
							maxLength={120}
							value={statusNote}
							onChange={(event) => setStatusNote(event.target.value)}
							className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal"
						/>
					</label>
					<div className="sm:col-span-2">
						{errorMessage && <p role="alert" className="mb-3 text-sm text-red-700">{errorMessage}</p>}
						{successMessage && <p role="status" className="mb-3 text-sm text-green-700">{successMessage}</p>}
						<button
							type="submit"
							disabled={isSaving}
							className="rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white hover:bg-[#8F6BAF] disabled:opacity-60"
						>
							{isSaving ? 'Saving…' : 'Save availability'}
						</button>
					</div>
				</form>
			)}
			{errorMessage && isLoading && <p role="alert" className="mt-4 text-sm text-red-700">{errorMessage}</p>}
		</section>
	);
}
