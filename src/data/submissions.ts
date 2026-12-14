import { supabase, supabaseConfigured } from '../auth/supabase';

export type PublicSubmission = {
	type: 'message';
	payload: {
		roblox_username: string;
		display_name: string;
		email?: string;
		subject: string;
		message: string;
	};
};

export async function submitPublicForm(submission: PublicSubmission, honeypot: string) {
	if (!supabaseConfigured || !supabase) {
		throw new Error('Supabase is not configured. Check the public client settings in .env.local.');
	}
	const { data, error } = await supabase.functions.invoke('public-submissions', {
		body: { ...submission, honeypot },
	});
	if (error) {
		throw new Error(data?.error ?? error.message);
	}
	if (data?.error) throw new Error(data.error);
	return data as { message: string };
}
