import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../cart/CartContext';
import type { House } from '../data/houses';

type HouseCardProps = {
	house: House;
};

export default function HouseCard({ house }: HouseCardProps) {
	const { addToCart } = useCart();
	const [cartFeedback, setCartFeedback] = useState<string | null>(null);
	const cover = house.house_images[0];
	const price = new Intl.NumberFormat().format(house.price);

	return (
		<article className="group overflow-hidden rounded-[24px] border border-[#EAD8E9] bg-white shadow-[0_8px_26px_-20px_rgba(56,41,64,0.45)] transition duration-300 hover:-translate-y-1 hover:border-[#D9C3E5] hover:shadow-[0_22px_46px_-26px_rgba(114,86,147,0.5)]">
			<Link to={`/houses/${house.id}`} className="block">
				{cover ? (
					<div className="overflow-hidden">
						<img src={cover.url} alt={cover.alt_text || house.name} className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
					</div>
				) : (
					<div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-[#F8DCE9] to-[#EEE3F5] text-5xl text-[#A784C6]" aria-label="No house image">
						⌂
					</div>
				)}
				<div className="space-y-3 p-5">
					<div className="flex items-center justify-between gap-3">
						<span className="rounded-full bg-[#F9F1F8] px-3 py-1 text-xs font-bold text-[#725693]">{house.category}</span>
						<span className={`text-xs font-bold ${house.available ? 'text-emerald-700' : 'text-[#76677C]'}`}>
							{house.available ? 'Available' : 'Not available'}
						</span>
					</div>
					<h2 className="text-lg font-bold transition-colors group-hover:text-[#725693]">{house.name}</h2>
					<p className="line-clamp-2 min-h-10 text-sm leading-5 text-[#76677C]">{house.description}</p>
					<div className="flex items-center justify-between pt-1">
						<span className="text-sm font-bold text-[#725693]">{price} {house.price_currency}</span>
						<span className="text-sm font-bold text-[#725693]">View details →</span>
					</div>
				</div>
			</Link>
			<div className="px-5 pb-5">
				<button
					type="button"
					disabled={!house.available}
					onClick={() => {
						const result = addToCart(house);
						setCartFeedback(result === 'added'
							? `${house.name} added to cart.`
							: result === 'limit'
								? 'Maximum quantity is 10 per house.'
								: 'This house is no longer available.');
					}}
					className="w-full rounded-xl bg-[#A784C6] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#8F6BAF] disabled:cursor-not-allowed disabled:bg-gray-300"
				>
					{house.available ? 'Add to cart' : 'Unavailable'}
				</button>
				{cartFeedback && <p role="status" className="mt-2 text-xs text-[#725693]">{cartFeedback}</p>}
			</div>
		</article>
	);
}
