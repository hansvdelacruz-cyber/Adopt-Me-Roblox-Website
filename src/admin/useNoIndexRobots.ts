import { useEffect } from 'react';

export default function useNoIndexRobots() {
	useEffect(() => {
		const existingMeta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
		const previousContent = existingMeta?.getAttribute('content') ?? null;
		const meta = existingMeta ?? document.createElement('meta');

		meta.setAttribute('name', 'robots');
		meta.setAttribute('content', 'noindex, nofollow');
		if (!existingMeta) document.head.appendChild(meta);

		return () => {
			if (existingMeta) {
				if (previousContent === null) existingMeta.removeAttribute('content');
				else existingMeta.setAttribute('content', previousContent);
			} else {
				meta.remove();
			}
		};
	}, []);
}
