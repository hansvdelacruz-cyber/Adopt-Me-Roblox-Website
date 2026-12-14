import { supabase, supabaseConfigured } from '../auth/supabase';

export type PublicSubmission =
	| {
		type: 'message';
		payload: {
			roblox_username: string;
			display_name: string;
			email: string;
			subject: string;
			message: string;
		};
	}
	| {
		type: 'trade_request';
		payload: {
			roblox_username: string;
			email: string;
			notes: string;
			items: { house_id: string; quantity: number }[];
		};
	};

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

async function getFunctionErrorMessage(error: unknown) {
	if (isRecord(error) && error.context instanceof Response) {
		try {
			const body: unknown = await error.context.clone().json();
			if (isRecord(body) && typeof body.error === 'string') return body.error;
		} catch {
			if (typeof error.message === 'string') return error.message;
		}
	}
	return error instanceof Error ? error.message : 'Unable to send your submission.';
}

export async function submitPublicForm(submission: PublicSubmission, honeypot: string) {
	if (!supabaseConfigured || !supabase) {
		throw new Error('Supabase is not configured. Check the public client settings in .env.local.');
	}
	const { data, error } = await supabase.functions.invoke('public-submissions', {
		body: { ...submission, honeypot },
	});
	if (error) {
		const responseError = isRecord(data) && typeof data.error === 'string'
			? data.error
			: await getFunctionErrorMessage(error);
		throw new Error(responseError);
	}
	if (!isRecord(data) || typeof data.message !== 'string') {
		throw new Error('The submission service returned an unexpected response.');
	}
	if (typeof data.error === 'string') throw new Error(data.error);
	return { message: data.message };
}
