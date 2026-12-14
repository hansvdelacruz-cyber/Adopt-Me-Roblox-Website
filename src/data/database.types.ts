type Table<Row, Insert, Update> = {
	Row: Row;
	Insert: Insert;
	Update: Update;
	Relationships: [];
};

export type Database = {
	public: {
		Tables: {
			admin_users: Table<
				{ user_id: string; created_at: string },
				{ user_id: string; created_at?: string },
				{ user_id?: string; created_at?: string }
			>;
			houses: Table<
				{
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
				},
				{
					id?: string;
					name: string;
					description: string;
					price?: number;
					price_currency?: string;
					category: string;
					available?: boolean;
					status?: 'draft' | 'published';
					created_at?: string;
					updated_at?: string;
				},
				{
					id?: string;
					name?: string;
					description?: string;
					price?: number;
					price_currency?: string;
					category?: string;
					available?: boolean;
					status?: 'draft' | 'published';
					created_at?: string;
					updated_at?: string;
				}
			>;
			house_images: Table<
				{
					id: string;
					house_id: string;
					storage_path: string;
					alt_text: string;
					display_order: number;
					created_at: string;
				},
				{
					id?: string;
					house_id: string;
					storage_path: string;
					alt_text?: string;
					display_order?: number;
					created_at?: string;
				},
				{
					id?: string;
					house_id?: string;
					storage_path?: string;
					alt_text?: string;
					display_order?: number;
					created_at?: string;
				}
			>;
			contact_messages: Table<
				{
					id: string;
					roblox_username: string;
					display_name: string;
					email: string | null;
					subject: string;
					message: string;
					created_at: string;
					read_at: string | null;
				},
				{
					id?: string;
					roblox_username: string;
					display_name: string;
					email?: string | null;
					subject: string;
					message: string;
					created_at?: string;
					read_at?: string | null;
				},
				{
					id?: string;
					roblox_username?: string;
					display_name?: string;
					email?: string | null;
					subject?: string;
					message?: string;
					created_at?: string;
					read_at?: string | null;
				}
			>;
			shop_settings: Table<
				{
					id: number;
					status: 'online' | 'building' | 'offline';
					status_note: string;
					updated_at: string;
				},
				{
					id?: number;
					status?: 'online' | 'building' | 'offline';
					status_note?: string;
					updated_at?: string;
				},
				{
					id?: number;
					status?: 'online' | 'building' | 'offline';
					status_note?: string;
					updated_at?: string;
				}
			>;
			submission_rate_limits: Table<
				{
					id: string;
					ip_hash: string;
					action: 'message';
					created_at: string;
				},
				{
					id?: string;
					ip_hash: string;
					action: 'message';
					created_at?: string;
				},
				{
					id?: string;
					ip_hash?: string;
					action?: 'message';
					created_at?: string;
				}
			>;
		};
		Views: { [_ in never]: never };
		Functions: {
			is_fbh_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
			consume_public_rate_limit: {
				Args: {
					p_ip_hash: string;
					p_action: 'message';
					p_limit: number;
					p_window_seconds: number;
				};
				Returns: boolean;
			};
		};
		Enums: { [_ in never]: never };
		CompositeTypes: { [_ in never]: never };
	};
};
