// Paste the full HTTPS profile or invite links here when they are ready.
export const socialLinks = [
	{ label: 'YouTube', url: 'https://www.youtube.com/@flaur_Beez' },
	{ label: 'TikTok', url: 'https://www.tiktok.com/@francine_2929?_r=1&_t=ZS-9CFBDEJN6dI' },
	{ label: 'Discord', url: 'https://discord.gg/pxyrUzgFmE' },
] as const;

export function getSafeSocialUrl(value: string) {
	try {
		const url = new URL(value);
		return url.protocol === 'https:' ? url.href : null;
	} catch {
		return null;
	}
}
