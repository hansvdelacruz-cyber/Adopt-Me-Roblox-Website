import { supabase, supabaseConfigured } from '../auth/supabase';
import { type House, type HouseImage } from './houses';
import type { Database } from './database.types';

type HouseRow = Database['public']['Tables']['houses']['Row'];
type HouseImageRow = Database['public']['Tables']['house_images']['Row'];

export type HouseInput = {
	name: string;
	description: string;
	price: number;
	price_currency: string;
	category: string;
	available: boolean;
	status: 'draft' | 'published';
};

export type AdminMessage = {
	id: string;
	roblox_username: string;
	display_name: string;
	email: string | null;
	subject: string;
	message: string;
	created_at: string;
	read_at: string | null;
};

function getClient() {
	if (!supabaseConfigured || !supabase) {
		throw new Error('Supabase is not configured. Check the public client settings in .env.local.');
	}
	return supabase;
}

async function mapHouseRows(rows: HouseRow[], imageRows: HouseImageRow[]): Promise<House[]> {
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

export async function getAdminHouses(): Promise<House[]> {
	const client = getClient();
	const { data, error } = await client
		.from('houses')
		.select('id,name,description,price,price_currency,category,available,status,created_at,updated_at')
		.order('created_at', { ascending: false });
	if (error) throw error;
	if (!data?.length) return [];
	const { data: imageRows, error: imageError } = await client
		.from('house_images')
		.select('id,house_id,storage_path,alt_text,display_order,created_at')
		.in('house_id', data.map((house) => house.id))
		.order('display_order');
	if (imageError) throw imageError;
	return mapHouseRows(data, imageRows ?? []);
}

export async function saveHouse(input: HouseInput, files: File[], houseId?: string): Promise<string> {
	const client = getClient();
	if (input.status === 'published' && !houseId && files.length === 0) {
		throw new Error('Add at least one screenshot before publishing a new house.');
	}
	if (input.status === 'published' && houseId && files.length === 0) {
		const { data, error } = await client
			.from('house_images')
			.select('id')
			.eq('house_id', houseId)
			.limit(1);
		if (error) throw error;
		if (!data?.length) throw new Error('Add at least one screenshot before publishing this house.');
	}
	const savedHouse = houseId
		? await client.from('houses').update(input).eq('id', houseId).select('id').single()
		: await client.from('houses').insert({ ...input, status: 'draft' }).select('id').single();
	if (savedHouse.error) throw savedHouse.error;
	const id = savedHouse.data.id;
	const uploadedPaths: string[] = [];

	try {
		for (const [index, file] of files.entries()) {
			const safeName = file.name.replace(/[^A-Za-z0-9._-]/g, '-').slice(-100);
			const storagePath = `${id}/${crypto.randomUUID()}-${safeName}`;
			const { error } = await client.storage
				.from('flaur-house-images')
				.upload(storagePath, file, { contentType: file.type, upsert: false });
			if (error) throw error;
			uploadedPaths.push(storagePath);
			const { error: imageError } = await client.from('house_images').insert({
				house_id: id,
				storage_path: storagePath,
				alt_text: `${input.name} view ${index + 1}`,
				display_order: index,
			});
			if (imageError) throw imageError;
		}
		if (!houseId && input.status === 'published') {
			const { error } = await client.from('houses').update({ status: 'published' }).eq('id', id);
			if (error) throw error;
		}
	} catch (error) {
		const cleanupErrors: string[] = [];
		if (uploadedPaths.length) {
			const { error: recordsError } = await client
				.from('house_images')
				.delete()
				.in('storage_path', uploadedPaths);
			if (recordsError) cleanupErrors.push(`image records: ${recordsError.message}`);
			const { error: storageError } = await client.storage.from('flaur-house-images').remove(uploadedPaths);
			if (storageError) cleanupErrors.push(`uploaded files: ${storageError.message}`);
		}
		if (!houseId) {
			const { error: houseError } = await client.from('houses').delete().eq('id', id);
			if (houseError) cleanupErrors.push(`draft listing: ${houseError.message}`);
		}
		if (cleanupErrors.length) {
			throw new Error(`${error instanceof Error ? error.message : 'Image upload failed.'} Cleanup also failed for ${cleanupErrors.join(', ')}.`);
		}
		throw error;
	}
	return id;
}

export async function getHouseForAdmin(id: string): Promise<House | null> {
	const client = getClient();
	const { data, error } = await client
		.from('houses')
		.select('id,name,description,price,price_currency,category,available,status,created_at,updated_at')
		.eq('id', id)
		.maybeSingle();
	if (error) throw error;
	if (!data) return null;
	const { data: imageRows, error: imageError } = await client
		.from('house_images')
		.select('id,house_id,storage_path,alt_text,display_order,created_at')
		.eq('house_id', id)
		.order('display_order');
	if (imageError) throw imageError;
	const [house] = await mapHouseRows([data], imageRows ?? []);
	return house;
}

export async function deleteHouseImage(image: HouseImage) {
	const client = getClient();
	const { error: storageError } = await client.storage
		.from('flaur-house-images')
		.remove([image.storage_path]);
	if (storageError) throw storageError;
	const { error } = await client.from('house_images').delete().eq('id', image.id);
	if (error) throw error;
}

export async function deleteHouse(house: House) {
	const client = getClient();
	if (house.house_images.length) {
		const { error: storageError } = await client.storage
			.from('flaur-house-images')
			.remove(house.house_images.map((image) => image.storage_path));
		if (storageError) throw storageError;
	}
	const { error } = await client.from('houses').delete().eq('id', house.id);
	if (error) throw error;
}

export async function getAdminMessages(): Promise<AdminMessage[]> {
	const { data, error } = await getClient()
		.from('contact_messages')
		.select('id,roblox_username,display_name,email,subject,message,created_at,read_at')
		.order('created_at', { ascending: false });
	if (error) throw error;
	return data ?? [];
}

export async function markMessageRead(messageId: string) {
	const { error } = await getClient()
		.from('contact_messages')
		.update({ read_at: new Date().toISOString() })
		.eq('id', messageId);
	if (error) throw error;
}

export async function deleteMessage(messageId: string) {
	const { error } = await getClient().from('contact_messages').delete().eq('id', messageId);
	if (error) throw error;
}

export async function getAdminCounts() {
	const client = getClient();
	const [houses, messages] = await Promise.all([
		client.from('houses').select('id', { count: 'exact', head: true }),
		client.from('contact_messages').select('id', { count: 'exact', head: true }).is('read_at', null),
	]);
	const error = houses.error ?? messages.error;
	if (error) throw error;
	return {
		houses: houses.count ?? 0,
		unreadMessages: messages.count ?? 0,
	};
}
