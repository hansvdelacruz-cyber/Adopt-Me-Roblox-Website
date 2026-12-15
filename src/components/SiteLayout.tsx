import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FaDiscord, FaTiktok, FaYoutube } from 'react-icons/fa';
import { getSafeSocialUrl, socialLinks } from '../data/socialLinks';
import SiteHeader from './SiteHeader';
import RulesModal from './RulesModal';

const socialIcons = {
	YouTube: FaYoutube,
	TikTok: FaTiktok,
	Discord: FaDiscord,
} as const;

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
					<div className="flex flex-wrap items-center gap-x-6 gap-y-4">
						<nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-[#725693]">
							<Link to="/trading-safety" className="hover:underline">Trading safety</Link>
							<Link to="/contact" className="hover:underline">Contact</Link>
						</nav>
						<div aria-label="Social media links" className="hidden items-center gap-2 lg:flex">
							{socialLinks.map(({ label, url }) => {
								const Icon = socialIcons[label];
								const safeUrl = getSafeSocialUrl(url);
								return safeUrl ? (
									<a
										key={label}
										href={safeUrl}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={label}
										title={label}
										className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C6DF] bg-white text-[#725693] transition hover:-translate-y-0.5 hover:bg-[#F9F1F8]"
									>
										<Icon aria-hidden="true" className="h-5 w-5" />
									</a>
								) : (
									<span
										key={label}
										aria-disabled="true"
										aria-label={`${label} link not configured`}
										title={`Paste the full HTTPS link in src/data/socialLinks.ts`}
										className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-[#D8C6DF] text-[#A99AAF]"
									>
										<Icon aria-hidden="true" className="h-5 w-5" />
									</span>
								);
							})}
						</div>
					</div>
				</div>
			</footer>
		</div>
	);
}
