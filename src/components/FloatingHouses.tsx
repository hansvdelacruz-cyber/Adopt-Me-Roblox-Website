export default function FloatingHouses() {
	return (
		<div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden rounded-[inherit] sm:block">
			<svg viewBox="0 0 96 96" className="house-doodle house-doodle--one absolute left-[45%] top-7 w-11">
				<path d="M14 43 48 14l34 29v34a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V43Z" fill="#FFF9FC" stroke="#A784C6" strokeWidth="3" strokeLinejoin="round" />
				<path d="m8 43 40-34 40 34" fill="none" stroke="#A784C6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
				<path d="M40 83V59a8 8 0 0 1 16 0v24" fill="#F8DCE9" stroke="#A784C6" strokeWidth="3" />
				<rect x="22" y="52" width="12" height="12" rx="3" fill="#F8DCE9" stroke="#A784C6" strokeWidth="2.5" />
				<rect x="62" y="52" width="12" height="12" rx="3" fill="#F8DCE9" stroke="#A784C6" strokeWidth="2.5" />
				<path d="M28 52v12m40-12v12" stroke="#A784C6" strokeWidth="2" />
			</svg>
			<svg viewBox="0 0 96 96" className="house-doodle house-doodle--two absolute bottom-5 left-[48%] w-14">
				<path d="M14 43 48 14l34 29v34a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V43Z" fill="#FFF9FC" stroke="#CB8DAF" strokeWidth="3" strokeLinejoin="round" />
				<path d="m8 43 40-34 40 34" fill="none" stroke="#CB8DAF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
				<path d="M40 83V59a8 8 0 0 1 16 0v24" fill="#EEE3F5" stroke="#CB8DAF" strokeWidth="3" />
				<rect x="22" y="52" width="12" height="12" rx="3" fill="#EEE3F5" stroke="#CB8DAF" strokeWidth="2.5" />
				<rect x="62" y="52" width="12" height="12" rx="3" fill="#EEE3F5" stroke="#CB8DAF" strokeWidth="2.5" />
				<path d="M28 52v12m40-12v12" stroke="#CB8DAF" strokeWidth="2" />
			</svg>
			<svg viewBox="0 0 96 96" className="house-doodle house-doodle--three absolute right-6 top-1/4 w-10">
				<path d="M14 43 48 14l34 29v34a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V43Z" fill="#FFF9FC" stroke="#91A995" strokeWidth="3" strokeLinejoin="round" />
				<path d="m8 43 40-34 40 34" fill="none" stroke="#91A995" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
				<path d="M40 83V59a8 8 0 0 1 16 0v24" fill="#F8DCE9" stroke="#91A995" strokeWidth="3" />
				<rect x="22" y="52" width="12" height="12" rx="3" fill="#F8DCE9" stroke="#91A995" strokeWidth="2.5" />
				<rect x="62" y="52" width="12" height="12" rx="3" fill="#F8DCE9" stroke="#91A995" strokeWidth="2.5" />
				<path d="M28 52v12m40-12v12" stroke="#91A995" strokeWidth="2" />
			</svg>
		</div>
	);
}
