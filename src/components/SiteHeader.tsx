import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../cart/CartContext';
import { getSafeSocialUrl, socialLinks } from '../data/socialLinks';
import CartDrawer from './CartDrawer';
import ShopStatusBadge from './ShopStatusBadge';

const publicNavigation = [
	{ to: '/', label: 'Home', end: true },
	{ to: '/houses', label: 'Explore houses' },
	{ to: '/About', label: 'About' },
	{ to: '/contact', label: 'Contact' },
];

export default function SiteHeader() {
	const { totalBuildCount, openCart } = useCart();
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const menuButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!isMobileMenuOpen) return;
		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === 'Escape') {
				setIsMobileMenuOpen(false);
				menuButtonRef.current?.focus();
			}
		}
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [isMobileMenuOpen]);

	return (
		<>
			<header className="sticky top-0 z-40 border-b border-[#EAD8E9]/80 bg-[#FFFAFD]/90 shadow-[0_8px_24px_-22px_rgba(56,41,64,0.45)] backdrop-blur-md">
				<div className="mx-auto max-w-7xl px-4 py-3 sm:px-8 sm:py-5">
					<div className="flex items-center justify-between gap-3">
						<Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label="Flaur Bee Houses home">
							<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F1E5F2] text-2xl font-bold text-[#A784C6] shadow-sm transition-transform duration-300 hover:-rotate-6 hover:scale-105 sm:h-11 sm:w-11">✿</span>
							<span className="min-w-0">
								<span className="block truncate text-sm font-bold sm:text-lg">Flaur Bee Houses</span>
								<span className="hidden text-[9px] font-bold tracking-widest text-[#76677C] sm:block">A LITTLE WORLD OF HOME</span>
							</span>
						</Link>
						<nav aria-label="Public navigation" className="hidden flex-wrap items-center gap-2 lg:flex">
							{publicNavigation.map(({ to, label, end }) => (
								<NavLink
									key={to}
									to={to}
									end={end}
									className={({ isActive }) =>
										`rounded-xl px-3 py-2 text-sm transition-colors ${
											isActive
												? 'bg-[#F1E5F2] font-bold text-[#725693]'
												: 'text-[#76677C] hover:bg-white hover:text-[#725693]'
										}`
									}
								>
									{label}
								</NavLink>
							))}
						</nav>
						<div className="flex shrink-0 items-center gap-2 sm:gap-3">
							<div className="hidden sm:block"><ShopStatusBadge /></div>
							<button
								type="button"
								onClick={() => {
									setIsMobileMenuOpen(false);
									openCart();
								}}
								aria-label={`Open saved houses cart, ${totalBuildCount} builds`}
								className="inline-flex items-center gap-2 rounded-xl border border-[#EAD8E9] bg-white px-2.5 py-2 text-sm font-bold text-[#725693] hover:bg-[#F9F1F8] sm:px-3"
							>
								<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
									<path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6" />
									<circle cx="10" cy="20" r="1" />
									<circle cx="18" cy="20" r="1" />
								</svg>
								<span className="hidden sm:inline">Cart</span>
								{totalBuildCount > 0 && (
									<span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#A784C6] px-1.5 py-0.5 text-[10px] text-white">
										{totalBuildCount}
									</span>
								)}
							</button>
							<button
								ref={menuButtonRef}
								type="button"
								onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
								aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
								aria-expanded={isMobileMenuOpen}
								aria-controls="mobile-navigation"
								className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAD8E9] bg-white text-[#725693] hover:bg-[#F9F1F8] lg:hidden"
							>
								{isMobileMenuOpen ? (
									<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
										<path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
									</svg>
								) : (
									<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
										<path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
									</svg>
								)}
							</button>
						</div>
					</div>
					{isMobileMenuOpen && (
						<nav id="mobile-navigation" aria-label="Mobile navigation" className="mt-4 space-y-4 border-t border-[#EAD8E9] pt-4 lg:hidden">
							<div className="grid gap-1">
								{publicNavigation.map(({ to, label, end }) => (
									<NavLink
										key={to}
										to={to}
										end={end}
										onClick={() => setIsMobileMenuOpen(false)}
										className={({ isActive }) =>
											`rounded-xl px-3 py-3 text-sm transition-colors ${
												isActive
													? 'bg-[#F1E5F2] font-bold text-[#725693]'
													: 'text-[#76677C] hover:bg-white hover:text-[#725693]'
											}`
										}
									>
										{label}
									</NavLink>
								))}
							</div>
							<div>
								<p className="mb-2 px-3 text-xs font-bold tracking-widest text-[#725693]">FOLLOW ALONG</p>
								<div className="flex flex-wrap gap-2">
									{socialLinks.map(({ label, url }) => {
										const safeUrl = getSafeSocialUrl(url);
										return safeUrl ? (
											<a
												key={label}
												href={safeUrl}
												target="_blank"
												rel="noopener noreferrer"
												className="rounded-xl border border-[#EAD8E9] bg-white px-3 py-2 text-sm font-bold text-[#725693] hover:bg-[#F9F1F8]"
											>
												{label}
											</a>
										) : (
											<span
												key={label}
												aria-disabled="true"
												title="Paste the full HTTPS link in src/data/socialLinks.ts"
												className="rounded-xl border border-dashed border-[#D8C6DF] px-3 py-2 text-sm text-[#76677C]"
											>
												{label} · add URL
											</span>
										);
									})}
								</div>
							</div>
						</nav>
					)}
				</div>
			</header>
			<CartDrawer />
		</>
	);
}
