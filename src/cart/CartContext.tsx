import { createContext, useCallback, useContext, useEffect, useMemo, useState, type PropsWithChildren } from 'react';
import type { House } from '../data/houses';

const storageKey = 'flaur_bee_cart';
const maxQuantityPerHouse = 10;
const storageWriteError = 'Cart changes could not be saved in this browser.';

export type CartItem = {
	id: string;
	title: string;
	price: number;
	priceCurrency: string;
	category: string;
	image: string;
	quantity: number;
	available: boolean;
};

type CartContextValue = {
	cartItems: CartItem[];
	totalItems: number;
	totalBuildCount: number;
	isCartOpen: boolean;
	storageError: string | null;
	addToCart: (house: House, quantity?: number) => 'added' | 'limit' | 'unavailable';
	updateQuantity: (id: string, quantity: number) => void;
	removeFromCart: (id: string) => void;
	clearCart: () => void;
	syncWithHouses: (houses: House[]) => void;
	openCart: () => void;
	closeCart: () => void;
};

type StoredCart = {
	cartItems: CartItem[];
	storageError: string | null;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseCartItem(value: unknown): CartItem | null {
	if (!isRecord(value)
		|| typeof value.id !== 'string'
		|| typeof value.title !== 'string'
		|| typeof value.price !== 'number'
		|| !Number.isFinite(value.price)
		|| typeof value.priceCurrency !== 'string'
		|| typeof value.category !== 'string'
		|| typeof value.image !== 'string'
		|| typeof value.quantity !== 'number'
		|| !Number.isInteger(value.quantity)
		|| typeof value.available !== 'boolean') {
		return null;
	}

	return {
		id: value.id,
		title: value.title,
		price: Math.max(0, value.price),
		priceCurrency: value.priceCurrency,
		category: value.category,
		image: value.image,
		quantity: Math.min(maxQuantityPerHouse, Math.max(1, value.quantity)),
		available: value.available,
	};
}

function readStoredCart(): StoredCart {
	if (typeof window === 'undefined') return { cartItems: [], storageError: null };
	try {
		const stored = window.localStorage.getItem(storageKey);
		if (!stored) return { cartItems: [], storageError: null };
		const parsed: unknown = JSON.parse(stored);
		if (!Array.isArray(parsed)) throw new Error('Stored cart is not a list.');
		const cartItems = parsed.map(parseCartItem).filter((item): item is CartItem => item !== null);
		return {
			cartItems,
			storageError: cartItems.length === parsed.length
				? null
				: 'Some saved cart entries were invalid and have been skipped.',
		};
	} catch {
		return {
			cartItems: [],
			storageError: 'The saved cart could not be read. It has been reset.',
		};
	}
}

function toCartItem(house: House, quantity: number): CartItem {
	return {
		id: house.id,
		title: house.name,
		price: house.price,
		priceCurrency: house.price_currency,
		category: house.category,
		image: house.house_images[0]?.url ?? '',
		quantity,
		available: house.available,
	};
}

export function CartProvider({ children }: PropsWithChildren) {
	const [initialCart] = useState(readStoredCart);
	const [cartItems, setCartItems] = useState(initialCart.cartItems);
	const [storageError, setStorageError] = useState(initialCart.storageError);
	const [isCartOpen, setIsCartOpen] = useState(false);

	useEffect(() => {
		try {
			window.localStorage.setItem(storageKey, JSON.stringify(cartItems));
			if (storageError === storageWriteError) setStorageError(null);
		} catch {
			setStorageError(storageWriteError);
		}
	}, [cartItems, storageError]);

	const addToCart = useCallback((house: House, quantity = 1) => {
		if (house.status !== 'published' || !house.available) return 'unavailable' as const;
		const requestedQuantity = Number.isFinite(quantity)
			? Math.min(maxQuantityPerHouse, Math.max(1, Math.floor(quantity)))
			: 1;
		const existing = cartItems.find((item) => item.id === house.id);
		const requestedTotal = (existing?.quantity ?? 0) + requestedQuantity;
		const nextQuantity = Math.min(maxQuantityPerHouse, requestedTotal);
		setCartItems((current) => {
			const index = current.findIndex((item) => item.id === house.id);
			const nextItem = toCartItem(house, nextQuantity);
			if (index === -1) return [...current, nextItem];
			return current.map((item, itemIndex) => itemIndex === index
				? { ...nextItem, quantity: nextQuantity }
				: item);
		});
		return requestedTotal > maxQuantityPerHouse ? 'limit' as const : 'added' as const;
	}, [cartItems]);

	const updateQuantity = useCallback((id: string, quantity: number) => {
		if (!Number.isFinite(quantity)) return;
		const nextQuantity = Math.min(maxQuantityPerHouse, Math.max(1, Math.floor(quantity)));
		setCartItems((current) => current.map((item) => item.id === id
			? { ...item, quantity: nextQuantity }
			: item));
	}, []);

	const removeFromCart = useCallback((id: string) => {
		setCartItems((current) => current.filter((item) => item.id !== id));
	}, []);

	const clearCart = useCallback(() => setCartItems([]), []);

	const syncWithHouses = useCallback((houses: House[]) => {
		const housesById = new Map(houses.map((house) => [house.id, house]));
		setCartItems((current) => current.map((item) => {
			const house = housesById.get(item.id);
			if (!house) return { ...item, available: false };
			return toCartItem(house, item.quantity);
		}));
	}, []);

	const totalBuildCount = useMemo(
		() => cartItems.reduce((total, item) => total + item.quantity, 0),
		[cartItems],
	);
	const value = useMemo<CartContextValue>(() => ({
		cartItems,
		totalItems: cartItems.length,
		totalBuildCount,
		isCartOpen,
		storageError,
		addToCart,
		updateQuantity,
		removeFromCart,
		clearCart,
		syncWithHouses,
		openCart: () => setIsCartOpen(true),
		closeCart: () => setIsCartOpen(false),
	}), [
		addToCart,
		cartItems,
		clearCart,
		isCartOpen,
		removeFromCart,
		storageError,
		syncWithHouses,
		totalBuildCount,
		updateQuantity,
	]);

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
	const context = useContext(CartContext);
	if (!context) throw new Error('useCart must be used inside CartProvider.');
	return context;
}
