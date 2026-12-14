import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';

type SiteLayoutProps = {
	children: ReactNode;
};

const publicNavigation = [
	{ to: '/', label: 'Home', end: true },
	{ to: '/houses', label: 'Explore houses' },
	{ to: '/About', label: 'About' },
	{ to: '/contact', label: 'Contact' },
];

export default function SiteLayout({ children }: SiteLayoutProps) {
	return (
		<div className="min-h-screen bg-[#FFF9FC] text-[#382940]">
			<header className="border-b border-[#EAD8E9] bg-[#FFFAFD]">
				<div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
					<Link to="/" className="flex items-center gap-3" aria-label="Flaur Bee Houses home">
						<span className="text-3xl font-bold text-[#A784C6]">✿</span>
						<span>
							<span className="block text-lg font-bold">Flaur Bee Houses</span>
							<span className="block text-[9px] font-bold tracking-widest text-[#76677C]">A LITTLE WORLD OF HOME</span>
						</span>
					</Link>
					<nav aria-label="Public navigation" className="flex flex-wrap items-center gap-2 sm:gap-5">
						{publicNavigation.map(({ to, label, end }) => (
							<NavLink
								key={to}
								to={to}
								end={end}
								className={({ isActive }) =>
									`rounded-lg px-2 py-2 text-sm ${
										isActive
											? 'font-bold text-[#725693]'
											: 'text-[#76677C] hover:text-[#725693]'
									}`
								}
							>
								{label}
							</NavLink>
						))}
					</nav>
				</div>
			</header>
			{children}
			<footer className="mt-16 bg-[#F2E5F2] px-5 py-8 text-sm text-[#76677C] sm:px-8">
				<div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
					<span>✿ Flaur Bee Houses · A little corner for big imaginations.</span>
					<span>New house listings are added by the site owner.</span>
				</div>
			</footer>
		</div>
	);
}
