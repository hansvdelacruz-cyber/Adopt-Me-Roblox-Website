import { useCallback, useEffect, useState } from 'react';
import { getShopSettings, type ShopSettings } from '../data/shop';

const defaultStatusNotes = {
	online: 'Online & Ready to Trade',
	building: 'Currently Building',
	offline: 'Currently Offline',
} as const;

const statusColors = {
	online: 'bg-emerald-500',
	building: 'bg-amber-400',
	offline: 'bg-gray-400',
} as const;

export default function ShopStatusBadge() {
	const [settings, setSettings] = useState<ShopSettings | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const refreshStatus = useCallback(async () => {
		try {
			setSettings(await getShopSettings());
			setErrorMessage(null);
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to load shop availability.');
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		void refreshStatus();
		const intervalId = window.setInterval(() => void refreshStatus(), 30_000);
		return () => window.clearInterval(intervalId);
	}, [refreshStatus]);

	if (isLoading) {
		return <span role="status" className="text-xs text-[#76677C]">Loading shop status…</span>;
	}
	if (!settings) {
		return (
			<span
				title={errorMessage ?? 'Shop availability is unavailable.'}
				className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1.5 text-xs text-[#76677C]"
			>
				<span className="h-2 w-2 rounded-full bg-gray-400" aria-hidden="true" />
				Status unavailable
			</span>
		);
	}

	return (
		<span
			title={errorMessage ?? undefined}
			className="inline-flex items-center gap-2 rounded-full bg-[#F9F1F8] px-3 py-1.5 text-xs font-medium text-[#76677C]"
		>
			<span className={`h-2 w-2 rounded-full ${statusColors[settings.status]}`} aria-hidden="true" />
			{settings.status_note || defaultStatusNotes[settings.status]}
		</span>
	);
}
