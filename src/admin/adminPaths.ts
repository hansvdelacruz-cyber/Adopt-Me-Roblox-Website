const adminBasePath = import.meta.env.VITE_ADMIN_PATH;

export { adminBasePath };

export function adminPath(path: string) {
	if (!adminBasePath) {
		throw new Error('VITE_ADMIN_PATH must be configured before using admin routes.');
	}
	return `${adminBasePath}${path}`;
}
