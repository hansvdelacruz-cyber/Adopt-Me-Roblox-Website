import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SiteLayout from '../components/SiteLayout';
import { submitPublicForm } from '../data/submissions';

export default function ContactPage() {
	const [searchParams] = useSearchParams();
	const houseName = searchParams.get('house')?.trim().slice(0, 100) ?? '';
	const [robloxUsername, setRobloxUsername] = useState('');
	const [displayName, setDisplayName] = useState('');
	const [email, setEmail] = useState('');
	const [subject, setSubject] = useState(() => houseName ? `Trade inquiry: ${houseName}` : '');
	const [message, setMessage] = useState(() => houseName
		? `Hi, I am interested in requesting an in-game trade for ${houseName}. Please let me know if it is available.`
		: '');
	const [honeypot, setHoneypot] = useState('');
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [successMessage, setSuccessMessage] = useState<string | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (honeypot.trim()) return;
		setErrorMessage(null);
		setSuccessMessage(null);
		setIsSubmitting(true);
		try {
			const result = await submitPublicForm({
				type: 'message',
				payload: {
					roblox_username: robloxUsername.trim(),
					display_name: displayName.trim(),
					email: email.trim(),
					subject: subject.trim(),
					message: message.trim(),
				},
			}, honeypot);
			setSuccessMessage(result.message);
			setRobloxUsername('');
			setDisplayName('');
			setEmail('');
			setSubject('');
			setMessage('');
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to send your message.');
		} finally {
			setIsSubmitting(false);
		}
	}

	return (
		<SiteLayout>
			<main className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1.3fr_0.7fr]">
				<section>
					<p className="text-xs font-bold tracking-widest text-[#725693]">SAY HELLO</p>
					<h1 className="mt-2 text-3xl font-bold sm:text-4xl">Let’s get in touch</h1>
					<p className="mt-3 text-sm leading-6 text-[#76677C]">
						Have a question about a house or simply want to say hello? Send a private note to the site owner.
					</p>
					<section aria-labelledby="trading-steps-title" className="mt-7 rounded-3xl border border-[#EAD8E9] bg-[#F8DCE9] p-6 sm:p-7">
						<p className="text-xs font-bold tracking-widest text-[#725693]">A SAFE, SIMPLE PROCESS</p>
						<h2 id="trading-steps-title" className="mt-2 text-xl font-bold">How trading works</h2>
						<ol className="mt-5 grid gap-4 sm:grid-cols-3">
							<li className="rounded-2xl bg-white p-4">
								<span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEE3F5] text-sm font-bold text-[#725693]">1</span>
								<p className="mt-3 text-sm leading-6 text-[#76677C]">Select your house(s) and submit your Roblox username. You can include your Discord username in the contact message.</p>
							</li>
							<li className="rounded-2xl bg-white p-4">
								<span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEE3F5] text-sm font-bold text-[#725693]">2</span>
								<p className="mt-3 text-sm leading-6 text-[#76677C]">Join my Adopt Me server to inspect the house live in-game.</p>
							</li>
							<li className="rounded-2xl bg-white p-4">
								<span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEE3F5] text-sm font-bold text-[#725693]">3</span>
								<p className="mt-3 text-sm leading-6 text-[#76677C]">Complete the trade 1-by-1 using Ride or Fly Potions.</p>
							</li>
						</ol>
					</section>
					<form onSubmit={handleSubmit} className="mt-7 space-y-5 rounded-3xl border border-[#EAD8E9] bg-white p-6 sm:p-8">
						<div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
							<label htmlFor="contact-website">Leave this blank</label>
							<input id="contact-website" name="website_url" maxLength={100} tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
						</div>
						<div className="grid gap-4 sm:grid-cols-2">
							<label className="space-y-2 text-sm font-bold" htmlFor="roblox-username">
								Roblox username
								<input id="roblox-username" required minLength={3} maxLength={20} pattern="[A-Za-z0-9_]+" value={robloxUsername} onChange={(event) => setRobloxUsername(event.target.value)} placeholder="Your Roblox username" className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal outline-none focus:ring-2 focus:ring-[#A784C6]/40" />
							</label>
							<label className="space-y-2 text-sm font-bold" htmlFor="display-name">
								Display name
								<input id="display-name" required maxLength={50} value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="What should we call you?" className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal outline-none focus:ring-2 focus:ring-[#A784C6]/40" />
							</label>
						</div>
						<label className="block space-y-2 text-sm font-bold" htmlFor="email">
							Email address
							<input id="email" type="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal outline-none focus:ring-2 focus:ring-[#A784C6]/40" />
						</label>
						<label className="block space-y-2 text-sm font-bold" htmlFor="subject">
							Subject
							<input id="subject" required minLength={3} maxLength={120} value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="What is your message about?" className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal outline-none focus:ring-2 focus:ring-[#A784C6]/40" />
						</label>
						<label className="block space-y-2 text-sm font-bold" htmlFor="message">
							Message
							<textarea id="message" required minLength={10} maxLength={500} rows={6} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Write your message here…" className="w-full resize-y rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal outline-none focus:ring-2 focus:ring-[#A784C6]/40" />
						</label>
						<p className="rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-900">
							Safety notice: Trade requests are inquiries, not purchases or reservations. No real-money deals or cross-trading. Complete any exchange through the official in-game trading feature; never send items separately or share account details. Read our <Link to="/trading-safety" className="font-bold underline">trading safety guidelines</Link>.
						</p>
						{errorMessage && <p role="alert" className="text-sm text-red-700">{errorMessage}</p>}
						{successMessage && <p role="status" className="text-sm text-green-700">{successMessage}</p>}
						<button type="submit" disabled={isSubmitting} className="rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white hover:bg-[#8F6BAF] disabled:opacity-60">
							{isSubmitting ? 'Sending…' : 'Send message →'}
						</button>
					</form>
				</section>
				<aside className="h-fit rounded-3xl bg-[#EEE3F5] p-7">
					<h2 className="text-xl font-bold">A note from Flaur Bee ♡</h2>
					<p className="mt-4 text-sm leading-6 text-[#76677C]">Thank you for visiting this little corner of the internet. Messages are private and can only be viewed by the site owner.</p>
					<p className="mt-5 text-xs font-bold tracking-widest text-[#725693]">PRIVATE &amp; PERSONAL</p>
				</aside>
			</main>
		</SiteLayout>
	);
}
