import type { ReactNode } from 'react';

type AuthLayoutProps = {
	eyebrow: string;
	title: string;
	description: string;
	children: ReactNode;
};

export function AuthLayout({ eyebrow, title, description, children }: AuthLayoutProps) {
	return (
		<main className="min-h-screen bg-[#FFF9FC] p-4 text-[#382940] sm:p-8">
			<div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
				<section className="hidden flex-col justify-between bg-[#EEE3F5] p-10 md:flex lg:p-14">
					<div>
						<p className="text-xl font-bold text-[#382940]">✿ Flaur Bee Houses</p>
						<p className="mt-20 max-w-sm text-4xl font-bold leading-tight">
							A little space for big imagination.
						</p>
						<p className="mt-5 max-w-sm text-[#76677C]">
							Explore lovely homes, share your ideas, and keep your community blooming.
						</p>
					</div>
					<img
						src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/9y65ofhc_expires_30_days.png"
						alt="A cozy house from the Flaur Bee Houses community"
						className="mt-10 h-64 w-full rounded-3xl object-cover"
					/>
				</section>
				<section className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
					<div className="w-full max-w-md">
						<p className="text-xs font-bold tracking-widest text-[#725693]">{eyebrow}</p>
						<h1 className="mt-4 text-3xl font-bold">{title}</h1>
						<p className="mt-3 text-sm leading-6 text-[#76677C]">{description}</p>
						<div className="mt-8">{children}</div>
					</div>
				</section>
			</div>
		</main>
	);
}

export const authInputClass =
	'w-full rounded-[10px] border border-[#EAD8E9] bg-[#F9F1F8] px-4 py-3 text-sm text-[#382940] outline-none focus:border-[#A784C6] focus:ring-2 focus:ring-[#A784C6]/20';

export const authButtonClass =
	'w-full rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#8F6BAF] disabled:cursor-not-allowed disabled:opacity-60';

export const authSecondaryButtonClass =
	'w-full rounded-xl border border-[#E2D1E8] bg-white px-5 py-3 text-sm font-bold text-[#472D54] transition hover:bg-[#FBF7FC] disabled:cursor-not-allowed disabled:opacity-60';
