import { useState, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { supabase } from '../auth/supabase';
import { adminPath } from './adminPaths';

type AdminLayoutProps = { children: ReactNode };

export default function AdminLayout({ children }: AdminLayoutProps) {
	const navigate = useNavigate();
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const navigation = [
		{ to: adminPath('/dashboard'), label: 'Overview', end: true },
		{ to: adminPath('/houses'), label: 'Houses' },
		{ to: adminPath('/houses/add'), label: 'Add a house' },
		{ to: adminPath('/messages'), label: 'Messages' },
	];

	async function handleSignOut() {
		setErrorMessage(null);
		if (!supabase) {
			setErrorMessage('Supabase is not configured.');
			return;
		}
		try {
			const { error } = await supabase.auth.signOut();
			if (error) throw error;
			window.sessionStorage.removeItem('flaur_bee_admin_add_house_draft');
			navigate(adminPath('/login'), { replace: true });
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to sign out.');
		}
	}

	return (
		<div className="min-h-screen bg-[#FFFAFD] text-[#382940] md:flex">
			<aside className="bg-[#F1E5F2] px-5 py-5 md:min-h-screen md:w-64 md:shrink-0 md:px-6">
				<Link to={adminPath('/dashboard')} className="text-lg font-bold">✿ Flaur Bee Houses</Link>
				<p className="mt-2 text-[10px] font-bold tracking-widest text-[#725693]">PRIVATE CREATOR STUDIO</p>
				<nav aria-label="Admin navigation" className="mt-8 flex gap-2 overflow-x-auto md:flex-col">
					{navigation.map(({ to, label, end }) => (
						<NavLink
							key={to}
							to={to}
							end={end}
							className={({ isActive }) =>
								`whitespace-nowrap rounded-xl px-3 py-3 text-sm ${
									isActive
										? 'bg-white font-bold text-[#725693]'
										: 'text-[#76677C] hover:bg-white/70'
								}`
							}
						>
							{label}
						</NavLink>
					))}
				</nav>
				<div className="mt-8 flex items-center gap-4 md:mt-16 md:flex-col md:items-start">
					<Link to="/" className="text-sm font-bold text-[#725693] hover:underline">View public site ↗</Link>
					<button
						type="button"
						onClick={handleSignOut}
						className="text-sm text-[#76677C] hover:text-[#725693]"
					>
						Log out
					</button>
				</div>
				{errorMessage && <p role="alert" className="mt-3 text-sm text-red-700">{errorMessage}</p>}
			</aside>
			<main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">{children}</main>
		</div>
	);
}
