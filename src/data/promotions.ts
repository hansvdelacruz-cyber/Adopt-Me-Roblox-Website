type PromoCartItem = {
	title: string;
	quantity: number;
	priceCurrency: string;
};

const emojiSegmenter = typeof Intl.Segmenter === 'undefined'
	? null
	: new Intl.Segmenter(undefined, { granularity: 'grapheme' });
const emojiPattern = /[\p{Extended_Pictographic}\p{Regional_Indicator}]/u;

function countEmojis(value: string) {
	if (emojiSegmenter) {
		return Array.from(emojiSegmenter.segment(value))
			.filter(({ segment }) => emojiPattern.test(segment))
			.length;
	}
	return (value.match(/\p{Extended_Pictographic}/gu) ?? []).length;
}

export function getPromoFreeHouseCount(items: readonly PromoCartItem[]) {
	let standardBuildCount = 0;
	let emojiEligibleBuildCount = 0;

	for (const item of items) {
		if (!/^(ride|fly) potions?$/i.test(item.priceCurrency.trim())) continue;

		const emojiCount = countEmojis(item.title);
		if (emojiCount === 2) {
			emojiEligibleBuildCount += item.quantity;
		} else if (emojiCount === 0) {
			standardBuildCount += item.quantity;
		}
	}

	return Math.floor(standardBuildCount / 2) + emojiEligibleBuildCount;
}
