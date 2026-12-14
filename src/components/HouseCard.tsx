import { Link } from 'react-router-dom';
import type { House } from '../data/houses';

type HouseCardProps = {
	house: House;
};

export default function HouseCard({ house }: HouseCardProps) {
	const cover = house.house_images[0];
	const price = new Intl.NumberFormat().format(house.price);

	return (
		<article className="overflow-hidden rounded-[20px] border border-[#EAD8E9] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
			<Link to={`/houses/${house.id}`} className="block">
				{cover ? (
					<img src={cover.url} alt={cover.alt_text || house.name} className="aspect-[16/10] w-full object-cover" />
				) : (
					<div className="flex aspect-[16/10] items-center justify-center bg-[#EEE3F5] text-5xl text-[#A784C6]" aria-label="No house image">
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
					<h2 className="text-lg font-bold">{house.name}</h2>
					<p className="line-clamp-2 min-h-10 text-sm leading-5 text-[#76677C]">{house.description}</p>
					<div className="flex items-center justify-between pt-1">
						<span className="text-sm font-bold text-[#725693]">{price} {house.price_currency}</span>
						<span className="text-sm font-bold text-[#725693]">View details →</span>
					</div>
				</div>
			</Link>
		</article>
	);
}
