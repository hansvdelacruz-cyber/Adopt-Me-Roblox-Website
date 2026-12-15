import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { getPublishedHousesByIds } from '../data/houses';
import { submitPublicForm } from '../data/submissions';
import { getPromoFreeHouseCount } from '../data/promotions';
import { useCart } from '../cart/CartContext';

export default function CartDrawer() {
	const {
		cartItems,
		totalItems,
		totalBuildCount,
		isCartOpen,
		storageError,
		updateQuantity,
		removeFromCart,
		clearCart,
		syncWithHouses,
		closeCart,
	} = useCart();
	const [robloxUsername, setRobloxUsername] = useState('');
	const [email, setEmail] = useState('');
	const [notes, setNotes] = useState('');
	const [honeypot, setHoneypot] = useState('');
	const [safetyAcknowledged, setSafetyAcknowledged] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isRefreshing, setIsRefreshing] = useState(false);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [refreshError, setRefreshError] = useState<string | null>(null);
	const [successMessage, setSuccessMessage] = useState<string | null>(null);
	const submitLock = useRef(false);
	const cartIds = cartItems.map((item) => item.id).join(',');
	const hasUnavailableHouse = cartItems.some((item) => !item.available);
	const promoFreeHouseCount = getPromoFreeHouseCount(cartItems);

	useEffect(() => {
		if (!isCartOpen || !cartIds) return;
		let isActive = true;
		setIsRefreshing(true);
		setRefreshError(null);
		void getPublishedHousesByIds(cartIds.split(','))
			.then((houses) => {
				if (isActive) syncWithHouses(houses);
			})
			.catch((error: unknown) => {
				if (isActive) setRefreshError(error instanceof Error ? error.message : 'Unable to refresh cart listings.');
			})
			.finally(() => {
				if (isActive) setIsRefreshing(false);
			});
		return () => {
			isActive = false;
		};
	}, [cartIds, isCartOpen, syncWithHouses]);

	useEffect(() => {
		if (!isCartOpen) setSafetyAcknowledged(false);
	}, [isCartOpen]);

	useEffect(() => {
		if (!isCartOpen) return;
		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === 'Escape') closeCart();
		}
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [closeCart, isCartOpen]);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (honeypot.trim()) return;
		if (submitLock.current || cartItems.length === 0 || hasUnavailableHouse || isRefreshing || !safetyAcknowledged) return;
		submitLock.current = true;
		setErrorMessage(null);
		setSuccessMessage(null);
		setIsSubmitting(true);
		try {
			const promoNote = promoFreeHouseCount > 0
				? `Promo deal: ${promoFreeHouseCount} random free house${promoFreeHouseCount === 1 ? '' : 's'} earned; confirm during in-game trade.`
				: '';
			const result = await submitPublicForm({
				type: 'trade_request',
				payload: {
					roblox_username: robloxUsername.trim(),
					email: email.trim(),
					notes: [notes.trim(), promoNote].filter(Boolean).join('\n'),
					items: cartItems.map(({ id, quantity }) => ({ house_id: id, quantity })),
				},
			}, honeypot);
			setSuccessMessage(result.message);
			clearCart();
			setRobloxUsername('');
			setEmail('');
			setNotes('');
			setSafetyAcknowledged(false);
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to send your trade request.');
		} finally {
			submitLock.current = false;
			setIsSubmitting(false);
		}
	}

	if (!isCartOpen) return null;

	return (
		<div className="fixed inset-0 z-50">
			<button
				type="button"
				aria-label="Close cart"
				onClick={closeCart}
				className="absolute inset-0 h-full w-full bg-black/40"
			/>
			<aside
				role="dialog"
				aria-modal="true"
				aria-labelledby="cart-title"
				className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-[#FFF9FC] shadow-2xl"
			>
				<header className="flex items-start justify-between border-b border-[#EAD8E9] bg-white px-5 py-5 sm:px-7">
					<div>
						<h2 id="cart-title" className="text-xl font-bold">Your house cart</h2>
						<p className="mt-1 text-sm text-[#76677C]">
							{totalItems} {totalItems === 1 ? 'listing' : 'listings'} · {totalBuildCount} {totalBuildCount === 1 ? 'build' : 'builds'}
						</p>
					</div>
					<button type="button" onClick={closeCart} aria-label="Close cart" className="rounded-lg px-3 py-2 text-[#725693] hover:bg-[#F9F1F8]">
						✕
					</button>
				</header>

				<div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7">
					{storageError && <p role="alert" className="mb-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{storageError}</p>}
					{refreshError && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-800">Could not refresh current listing details: {refreshError}</p>}
					{isRefreshing && <p role="status" className="mb-4 text-sm text-[#76677C]">Checking current listing availability…</p>}
					{successMessage && <p role="status" className="mb-4 rounded-xl bg-green-50 p-3 text-sm text-green-800">{successMessage}</p>}
					{cartItems.length === 0 ? (
						<div className="rounded-2xl bg-white p-6 text-center">
							<p className="font-bold">Your cart is empty</p>
							<p className="mt-2 text-sm text-[#76677C]">Save a house here to include it in a trade request.</p>
							<button type="button" onClick={closeCart} className="mt-5 rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white hover:bg-[#8F6BAF]">
								Continue shopping
							</button>
						</div>
					) : (
						<>
							<div className="space-y-3">
								{cartItems.map((item) => (
									<article key={item.id} className="flex gap-3 rounded-2xl border border-[#EAD8E9] bg-white p-3">
										{item.image ? (
											<img src={item.image} alt={item.title} className="h-20 w-24 shrink-0 rounded-xl object-cover" />
										) : (
											<div className="flex h-20 w-24 shrink-0 items-center justify-center rounded-xl bg-[#EEE3F5] text-3xl text-[#A784C6]" aria-hidden="true">
												⌂
											</div>
										)}
										<div className="min-w-0 flex-1">
											<div className="flex items-start justify-between gap-2">
												<div className="min-w-0">
													<h3 className="truncate font-bold">{item.title}</h3>
													<p className="text-xs text-[#76677C]">{item.category}</p>
												</div>
												<button
													type="button"
													disabled={isSubmitting}
													onClick={() => removeFromCart(item.id)}
													className="text-xs font-bold text-red-700 hover:underline disabled:opacity-50"
												>
													Remove
												</button>
											</div>
											<p className="mt-2 text-sm font-bold text-[#725693]">
												{new Intl.NumberFormat().format(item.price)} {item.priceCurrency ?? 'Bucks'}
											</p>
											{!item.available && <p className="mt-1 text-xs font-bold text-red-700">No longer available — remove this listing to continue.</p>}
											<div className="mt-2 flex items-center gap-2">
												<button
													type="button"
													aria-label={`Decrease ${item.title} quantity`}
													disabled={isSubmitting || item.quantity <= 1}
													onClick={() => updateQuantity(item.id, item.quantity - 1)}
													className="h-8 w-8 rounded-lg border border-[#EAD8E9] font-bold text-[#725693] disabled:opacity-40"
												>
													−
												</button>
												<span className="min-w-6 text-center text-sm font-bold">{item.quantity}</span>
												<button
													type="button"
													aria-label={`Increase ${item.title} quantity`}
													disabled={isSubmitting || item.quantity >= 10}
													onClick={() => updateQuantity(item.id, item.quantity + 1)}
													className="h-8 w-8 rounded-lg border border-[#EAD8E9] font-bold text-[#725693] disabled:opacity-40"
												>
													+
												</button>
											</div>
										</div>
									</article>
								))}
							</div>

							<div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#EEE3F5] p-4">
								<p className="text-sm font-bold">Total requested builds: {totalBuildCount}</p>
								<button
									type="button"
									disabled={isSubmitting}
									onClick={clearCart}
									className="text-sm font-bold text-red-700 hover:underline disabled:opacity-50"
								>
									Clear cart
								</button>
							</div>

							<div className={`mt-4 rounded-xl p-4 ${promoFreeHouseCount > 0 ? 'bg-emerald-50 text-emerald-900' : 'bg-[#F9F1F8] text-[#76677C]'}`}>
								<p className="text-sm font-bold">Promo deals</p>
								<p className="mt-1 text-sm leading-5">
									{promoFreeHouseCount > 0
										? `You qualify for ${promoFreeHouseCount} random free house${promoFreeHouseCount === 1 ? '' : 's'}! The bonus house will be revealed during the in-game trade.`
										: 'Add 2 eligible non-emoji houses, or a house with exactly 2 emoji in its name, to qualify for a random free house.'}
								</p>
								<p className="mt-2 text-xs leading-5">Ride or Fly Potion trades only. Eligibility is confirmed with your trade request.</p>
							</div>

							<form onSubmit={handleSubmit} className="mt-5 space-y-4 rounded-2xl border border-[#EAD8E9] bg-white p-5">
								<div>
									<h3 className="font-bold">Send a trade request</h3>
									<p className="mt-1 text-xs leading-5 text-[#76677C]">No account is needed. This request is not a purchase or reservation; the site owner will follow up about the selected builds.</p>
								</div>
								<div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
									<label htmlFor="cart-website">Leave this blank</label>
									<input
										id="cart-website"
										name="website_url"
										maxLength={100}
										tabIndex={-1}
										autoComplete="off"
										value={honeypot}
										onChange={(event) => setHoneypot(event.target.value)}
									/>
								</div>
								<label className="block space-y-2 text-sm font-bold" htmlFor="cart-roblox-username">
									Roblox username
									<input
										id="cart-roblox-username"
										required
										minLength={3}
										maxLength={20}
										pattern="[A-Za-z0-9_]+"
										value={robloxUsername}
										onChange={(event) => setRobloxUsername(event.target.value)}
										placeholder="Your Roblox username"
										className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal"
									/>
								</label>
								<label className="block space-y-2 text-sm font-bold" htmlFor="cart-email">
									Email address
									<input
										id="cart-email"
										type="email"
										required
										maxLength={254}
										value={email}
										onChange={(event) => setEmail(event.target.value)}
										placeholder="you@example.com"
										className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal"
									/>
								</label>
								<label className="block space-y-2 text-sm font-bold" htmlFor="cart-trade-notes">
									Extra trade notes <span className="font-normal text-[#76677C]">(optional)</span>
									<textarea
										id="cart-trade-notes"
										maxLength={500}
										rows={3}
										value={notes}
										onChange={(event) => setNotes(event.target.value)}
										placeholder="Any questions or instructions?"
										className="w-full resize-y rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal"
									/>
								</label>
								<div className="rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-900">
									<p>
										No real-money deals or cross-trading. Never share passwords or verification codes. Complete any exchange through the official in-game trading feature; don’t send items separately. Read the <Link to="/trading-safety" className="font-bold underline">trading safety guidelines</Link>.
									</p>
									<label htmlFor="trade-safety-acknowledgement" className="mt-3 flex items-start gap-2 font-bold">
										<input
											id="trade-safety-acknowledgement"
											type="checkbox"
											required
											checked={safetyAcknowledged}
											onChange={(event) => setSafetyAcknowledged(event.target.checked)}
											className="mt-0.5 h-4 w-4 shrink-0 accent-[#A784C6]"
										/>
										I understand this only sends a request, and I won’t send items outside the in-game trade.
									</label>
								</div>
								{errorMessage && <p role="alert" className="text-sm text-red-700">{errorMessage}</p>}
								<button
									type="submit"
									disabled={isSubmitting || isRefreshing || hasUnavailableHouse || !safetyAcknowledged}
									className="w-full rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white hover:bg-[#8F6BAF] disabled:cursor-not-allowed disabled:opacity-60"
								>
									{isSubmitting ? 'Sending request…' : 'Send trade request'}
								</button>
								<button type="button" onClick={closeCart} className="w-full rounded-xl border border-[#EAD8E9] px-5 py-3 text-sm font-bold text-[#725693] hover:bg-[#F9F1F8]">
									Continue shopping
								</button>
							</form>
						</>
					)}
				</div>
			</aside>
		</div>
	);
}
