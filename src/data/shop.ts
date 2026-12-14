import { supabase, supabaseConfigured } from '../auth/supabase';
import type { Database } from './database.types';

export type ShopStatus = Database['public']['Tables']['shop_settings']['Row']['status'];
export type ShopSettings = Database['public']['Tables']['shop_settings']['Row'];

function getClient() {
	if (!supabaseConfigured || !supabase) {
		throw new Error('Supabase is not configured. Check the public client settings in .env.local.');
	}
	return supabase;
}

function throwShopSettingsError(error: { code?: string; message: string }): never {
	if (error.code === 'PGRST205' || error.code === '42P01') {
		throw new Error(
			'Shop availability is not set up in Supabase yet. Apply supabase/migrations/20261215000000_shop_settings.sql, then reload.',
		);
	}
	throw error;
}

export async function getShopSettings(): Promise<ShopSettings> {
	const { data, error } = await getClient()
		.from('shop_settings')
		.select('id,status,status_note,updated_at')
		.eq('id', 1)
		.single();
	if (error) throwShopSettingsError(error);
	return data;
}

export async function saveShopSettings(status: ShopStatus, statusNote: string): Promise<ShopSettings> {
	const { data, error } = await getClient()
		.from('shop_settings')
		.update({ status, status_note: statusNote.trim() })
		.eq('id', 1)
		.select('id,status,status_note,updated_at')
		.single();
	if (error) throwShopSettingsError(error);
	return data;
}
