import { supabase, supabaseConfigured } from '../auth/supabase';
import type { Database } from './database.types';

type HouseRow = Database['public']['Tables']['houses']['Row'];
type HouseImageRow = Database['public']['Tables']['house_images']['Row'];

export const HOUSE_CATEGORIES = [
	'Gingerbread Mansion',
	'Monster Mansion',
	'FairyTale Castle',
	'Beehive House',
	'Tiny Home',
	'Family Home',
	'Estate',
	'Pizza Place',
	'Moon House',
	'Ice Cream House',
	'Donut Home',
	'Queenslander Home',
	'Bunker Home',
	'Shop House',
	'Fairy House',
	'Racetrack House',
	'Haunted House',
	'Mountain Home',
	'Sandbox Island',
	'Hollywood House',
	'Crooked Home',
] as const;

export type HouseImage = {
	id: string;
	storage_path: string;
	alt_text: string;
	display_order: number;
	url: string;
};

export type House = {
	id: string;
	name: string;
	description: string;
	price: number;
	price_currency: string;
	category: string;
	available: boolean;
	status: 'draft' | 'published';
	created_at: string;
	updated_at: string;
	house_images: HouseImage[];
};

function getClient() {
	if (!supabaseConfigured || !supabase) {
		throw new Error('Supabase is not configured. Check the public client settings in .env.local.');
	}
	return supabase;
}

async function addSignedImageUrls(rows: HouseRow[], imageRows: HouseImageRow[]): Promise<House[]> {
	const client = getClient();
	return Promise.all(rows.map(async (row) => {
		const images = await Promise.all(
			imageRows
				.filter((image) => image.house_id === row.id)
				.sort((left, right) => left.display_order - right.display_order)
				.map(async (image) => {
					const { data, error } = await client.storage
						.from('flaur-house-images')
						.createSignedUrl(image.storage_path, 3600);
					if (error) throw new Error(`Unable to load an image for ${row.name}: ${error.message}`);
					return { ...image, url: data.signedUrl };
				}),
		);
		return { ...row, house_images: images };
	}));
}

export async function getPublishedHouses(): Promise<House[]> {
	const client = getClient();
	const { data, error } = await client
		.from('houses')
		.select('id,name,description,price,price_currency,category,available,status,created_at,updated_at')
		.eq('status', 'published')
		.order('created_at', { ascending: false });
	if (error) throw error;
	if (!data?.length) return [];
	const { data: imageRows, error: imageError } = await client
		.from('house_images')
		.select('id,house_id,storage_path,alt_text,display_order,created_at')
		.in('house_id', data.map((house) => house.id))
		.order('display_order');
	if (imageError) throw imageError;
	return addSignedImageUrls(data, imageRows ?? []);
}

export async function getPublishedHousesByIds(ids: string[]): Promise<House[]> {
	if (!ids.length) return [];
	const client = getClient();
	const { data, error } = await client
		.from('houses')
		.select('id,name,description,price,price_currency,category,available,status,created_at,updated_at')
		.eq('status', 'published')
		.in('id', ids);
	if (error) throw error;
	if (!data?.length) return [];
	const { data: imageRows, error: imageError } = await client
		.from('house_images')
		.select('id,house_id,storage_path,alt_text,display_order,created_at')
		.in('house_id', data.map((house) => house.id))
		.order('display_order');
	if (imageError) throw imageError;
	return addSignedImageUrls(data, imageRows ?? []);
}

export async function getPublishedHouse(id: string): Promise<House | null> {
	const client = getClient();
	const { data, error } = await client
		.from('houses')
		.select('id,name,description,price,price_currency,category,available,status,created_at,updated_at')
		.eq('id', id)
		.eq('status', 'published')
		.maybeSingle();
	if (error) throw error;
	if (!data) return null;
	const { data: imageRows, error: imageError } = await client
		.from('house_images')
		.select('id,house_id,storage_path,alt_text,display_order,created_at')
		.eq('house_id', id)
		.order('display_order');
	if (imageError) throw imageError;
	const [house] = await addSignedImageUrls([data], imageRows ?? []);
	return house;
}

