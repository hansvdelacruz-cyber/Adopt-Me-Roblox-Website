import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../cart/CartContext';
import SiteLayout from '../components/SiteLayout';
import { getPublishedHouse, type House } from '../data/houses';

export default function HouseDetailsPage() {
	const { id } = useParams<{ id: string }>();
	const { addToCart } = useCart();
	const [house, setHouse] = useState<House | null>(null);
	const [selectedImage, setSelectedImage] = useState(0);
	const [quantity, setQuantity] = useState(1);
	const [cartFeedback, setCartFeedback] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	useEffect(() => {
		let isActive = true;
		setIsLoading(true);
		setErrorMessage(null);
		setHouse(null);
		setSelectedImage(0);
		setQuantity(1);
		setCartFeedback(null);
		if (!id || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
			setErrorMessage('That house could not be found.');
			setIsLoading(false);
			return;
		}
		void getPublishedHouse(id)
			.then((item) => {
				if (isActive) setHouse(item);
			})
			.catch((error: unknown) => {
				if (isActive) setErrorMessage(error instanceof Error ? error.message : 'Unable to load this house.');
			})
			.finally(() => {
				if (isActive) setIsLoading(false);
			});
		return () => {
			isActive = false;
		};
	}, [id]);

	const image = house?.house_images[selectedImage];

	return (
		<SiteLayout>
			<main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
				<Link to="/houses" className="text-sm font-bold text-[#725693] hover:underline">← Back to houses</Link>
				{isLoading && <p role="status" className="py-12 text-[#76677C]">Loading house details…</p>}
				{errorMessage && <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-800">{errorMessage}</p>}
				{!isLoading && !errorMessage && !house && (
					<div className="mt-8 rounded-2xl bg-white p-8">
						<h1 className="text-2xl font-bold">House not found</h1>
						<p className="mt-2 text-[#76677C]">This listing may have been removed or is not published.</p>
					</div>
				)}
				{house && (
					<div className="mt-7 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
						<section>
							<div className="overflow-hidden rounded-3xl bg-[#EEE3F5]">
								{image ? (
									<img src={image.url} alt={image.alt_text || house.name} className="aspect-[4/3] w-full object-cover" />
								) : (
									<div className="flex aspect-[4/3] items-center justify-center text-7xl text-[#A784C6]">⌂</div>
								)}
							</div>
							{house.house_images.length > 1 && (
								<div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
									{house.house_images.map((houseImage, index) => (
										<button
											key={houseImage.id}
											type="button"
											onClick={() => setSelectedImage(index)}
											aria-label={`View image ${index + 1}`}
											aria-pressed={selectedImage === index}
											className={`overflow-hidden rounded-xl border-2 ${selectedImage === index ? 'border-[#A784C6]' : 'border-transparent'}`}
										>
											<img src={houseImage.url} alt={houseImage.alt_text || `${house.name} view ${index + 1}`} className="aspect-square w-full object-cover" />
										</button>
									))}
								</div>
							)}
						</section>
						<aside className="h-fit rounded-3xl border border-[#EAD8E9] bg-white p-6 sm:p-8">
							<span className="rounded-full bg-[#F9F1F8] px-3 py-1 text-xs font-bold text-[#725693]">{house.category}</span>
							<h1 className="mt-4 text-3xl font-bold">{house.name}</h1>
							<p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#76677C]">{house.description}</p>
							<div className="mt-7 border-t border-[#EAD8E9] pt-5">
								<p className="text-xs font-bold tracking-wider text-[#76677C]">IN-GAME TRADE VALUE</p>
								<p className="mt-1 text-2xl font-bold text-[#725693]">{new Intl.NumberFormat().format(house.price)} {house.price_currency}</p>
							</div>
							<p className={`mt-4 text-sm font-bold ${house.available ? 'text-emerald-700' : 'text-[#76677C]'}`}>
								{house.available ? 'Currently available' : 'Currently unavailable'}
							</p>
							{house.available && (
								<div className="mt-6">
									<p className="text-sm font-bold">Build quantity</p>
									<div className="mt-2 flex items-center gap-3">
										<button
											type="button"
											aria-label="Decrease quantity"
											disabled={quantity <= 1}
											onClick={() => setQuantity((current) => Math.max(1, current - 1))}
											className="h-10 w-10 rounded-xl border border-[#EAD8E9] text-lg font-bold text-[#725693] disabled:opacity-40"
										>
											−
										</button>
										<span aria-live="polite" className="min-w-8 text-center font-bold">{quantity}</span>
										<button
											type="button"
											aria-label="Increase quantity"
											disabled={quantity >= 10}
											onClick={() => setQuantity((current) => Math.min(10, current + 1))}
											className="h-10 w-10 rounded-xl border border-[#EAD8E9] text-lg font-bold text-[#725693] disabled:opacity-40"
										>
											+
										</button>
										<button
											type="button"
											onClick={() => {
												const result = addToCart(house, quantity);
												setCartFeedback(result === 'added'
													? `${quantity} ${house.name} build${quantity === 1 ? '' : 's'} added to cart.`
													: result === 'limit'
														? 'Maximum quantity is 10 per house.'
														: 'This house is no longer available.');
											}}
											className="rounded-xl bg-[#A784C6] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#8F6BAF]"
										>
											Add to cart
										</button>
									</div>
									{cartFeedback && <p role="status" className="mt-3 text-sm text-[#725693]">{cartFeedback}</p>}
								</div>
							)}
							<Link to={`/contact?house=${encodeURIComponent(house.name)}`} className="mt-7 inline-flex rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white hover:bg-[#8F6BAF]">
								Ask about an in-game trade
							</Link>
						</aside>
					</div>
				)}
			</main>
		</SiteLayout>
	);
}
