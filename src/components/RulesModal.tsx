import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'flaur_bee_rules_accepted';

const rules = [
	'Adopt Me items only: I strictly accept Ride Potions or Fly Potions only.',
	'Zero cross-trading or real-world money (IRL): No cash, Robux, gift cards, or items from other games.',
	'Safe 1-by-1 trading: I do not go first. Houses are traded 1-by-1 safely in-game.',
	'Respectful conduct: No toxicity, trolling, or fake offers.',
];

export default function RulesModal() {
	const [isOpen, setIsOpen] = useState(() => localStorage.getItem(STORAGE_KEY) !== 'true');
	const agreeButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!isOpen) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		agreeButtonRef.current?.focus();
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [isOpen]);

	if (!isOpen) return null;

	function handleAgree() {
		localStorage.setItem(STORAGE_KEY, 'true');
		setIsOpen(false);
	}

	return (
		<div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#382940]/60 p-4">
			<section
				role="dialog"
				aria-modal="true"
				aria-labelledby="trading-rules-title"
				aria-describedby="trading-rules-description"
				onKeyDown={(event) => {
					if (event.key === 'Tab' || event.key === 'Escape') {
						event.preventDefault();
						agreeButtonRef.current?.focus();
					}
				}}
				className="max-h-[calc(100vh-2rem)] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#EAD8E9] bg-[#FFF9FC] p-6 shadow-2xl sm:p-8"
			>
				<p className="text-xs font-bold tracking-widest text-[#725693]">PLEASE READ BEFORE CONTINUING</p>
				<h2 id="trading-rules-title" className="mt-2 text-2xl font-bold sm:text-3xl">Trading rules</h2>
				<p id="trading-rules-description" className="mt-3 text-sm leading-6 text-[#76677C]">
					Please review and agree to these rules before browsing the site.
				</p>
				<ul className="mt-6 space-y-3">
					{rules.map((rule) => (
						<li key={rule} className="rounded-2xl border border-[#EAD8E9] bg-white p-4 text-sm leading-6 text-[#382940]">
							{rule}
						</li>
					))}
				</ul>
				<button
					ref={agreeButtonRef}
					type="button"
					onClick={handleAgree}
					className="mt-6 w-full rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#8F6BAF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#725693]"
				>
					I Agree &amp; Understand
				</button>
			</section>
		</div>
	);
}
