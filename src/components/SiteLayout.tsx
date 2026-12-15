import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import RulesModal from './RulesModal';

type SiteLayoutProps = {
	children: ReactNode;
};

export default function SiteLayout({ children }: SiteLayoutProps) {
	return (
		<div className="min-h-screen bg-[#FFF9FC] text-[#382940]">
			<SiteHeader />
			{children}
			<RulesModal />
			<footer className="mt-16 bg-[#F2E5F2] px-5 py-8 text-sm text-[#76677C] sm:px-8">
				<div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
					<div>
						<p className="font-bold text-[#382940]">✿ Flaur Bee Houses</p>
						<p className="mt-1 text-xs">An independent fan showcase, not affiliated with Roblox or Adopt Me.</p>
					</div>
					<nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-[#725693]">
						<Link to="/trading-safety" className="hover:underline">Trading safety</Link>
						<Link to="/contact" className="hover:underline">Contact</Link>
					</nav>
				</div>
			</footer>
		</div>
	);
}
