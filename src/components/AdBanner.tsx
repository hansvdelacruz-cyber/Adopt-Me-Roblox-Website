import { useEffect, useRef } from 'react';

export default function AdBanner() {
	const adContainerRef = useRef<HTMLDivElement>(null);
	const isLocalhost = typeof window !== 'undefined'
		&& ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);

	useEffect(() => {
		const container = adContainerRef.current;
		if (!container || isLocalhost || container.childNodes.length > 0) return;

		Object.assign(window, {
			atOptions: {
				key: 'a00bef42b3f22ddb7bbdb2ba74dda20f',
				format: 'iframe',
				height: 250,
				width: 300,
				params: {},
			},
		});

		const script = document.createElement('script');
		script.type = 'text/javascript';
		script.dataset.cfasync = 'false';
		script.src = 'https://bauval.org/22/a00bef42b3f22ddb7bbdb2ba74dda20f';
		script.async = true;
		container.appendChild(script);
	}, [isLocalhost]);

	return (
		<section aria-label="Advertisement" className="my-10 flex min-h-[250px] items-center justify-center px-2">
			<div
				ref={adContainerRef}
				className="flex h-[250px] w-full max-w-[300px] items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#D8C6DF] bg-white/70 text-xs font-medium tracking-wide text-[#76677C]"
			>
				{isLocalhost && 'Advertisement'}
			</div>
		</section>
	);
}
