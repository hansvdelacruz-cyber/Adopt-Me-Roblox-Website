import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
	'Access-Control-Allow-Origin': '*',
	'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
	'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

type Submission = {
	type?: unknown;
	honeypot?: unknown;
	payload?: unknown;
};

function jsonResponse(status: number, body: Record<string, string>) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { ...corsHeaders, 'Content-Type': 'application/json' },
	});
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function text(value: unknown, min: number, max: number): string | null {
	if (typeof value !== 'string') return null;
	const normalized = value.trim();
	return normalized.length >= min && normalized.length <= max ? normalized : null;
}

function validRobloxUsername(value: unknown): string | null {
	const username = text(value, 3, 20);
	return username && /^[A-Za-z0-9_]+$/.test(username) ? username : null;
}

async function hashIp(ip: string, salt: string) {
	const digest = await crypto.subtle.digest(
		'SHA-256',
		new TextEncoder().encode(`${salt}:${ip}`),
	);
	return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (request) => {
	if (request.method === 'OPTIONS') {
		return new Response('ok', { headers: corsHeaders });
	}
	if (request.method !== 'POST') {
		return jsonResponse(405, { error: 'Method not allowed.' });
	}
	const contentLength = Number(request.headers.get('content-length') ?? '0');
	if (contentLength > 20_000) {
		return jsonResponse(413, { error: 'Submission is too large.' });
	}

	const supabaseUrl = Deno.env.get('SUPABASE_URL');
	const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
	const rateLimitSalt = Deno.env.get('RATE_LIMIT_SALT');
	if (!supabaseUrl || !serviceRoleKey || !rateLimitSalt) {
		console.error('Public submissions function is missing server configuration.');
		return jsonResponse(503, { error: 'Submissions are temporarily unavailable.' });
	}

	let body: Submission;
	try {
		body = await request.json() as Submission;
	} catch {
		return jsonResponse(400, { error: 'Request must contain valid JSON.' });
	}

	if (typeof body.honeypot === 'string' && body.honeypot.trim()) {
		return jsonResponse(400, { error: 'Unable to accept this submission.' });
	}
	if (!isRecord(body.payload)) {
		return jsonResponse(400, { error: 'Submission details are invalid.' });
	}

	const payload = body.payload;
	const robloxUsername = validRobloxUsername(payload.roblox_username);
	const displayName = text(payload.display_name, 1, 60);
	if (!robloxUsername || !displayName) {
		return jsonResponse(400, { error: 'Enter a valid Roblox username and display name.' });
	}

	if (body.type !== 'message') {
		return jsonResponse(400, { error: 'Unknown submission type.' });
	}

	const client = createClient(supabaseUrl, serviceRoleKey, {
		auth: { autoRefreshToken: false, persistSession: false },
	});

	const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
	const ipAddress = request.headers.get('cf-connecting-ip')
		?? request.headers.get('x-real-ip')
		?? forwardedFor
		?? 'unknown';

	try {
		const { data: allowed, error: rateError } = await client.rpc('consume_public_rate_limit', {
			p_ip_hash: await hashIp(ipAddress, rateLimitSalt),
			p_action: 'message',
			p_limit: 4,
			p_window_seconds: 3600,
		});
		if (rateError) throw rateError;
		if (!allowed) return jsonResponse(429, { error: 'Too many submissions. Please try again later.' });

		const subject = text(payload.subject, 3, 120);
		const message = text(payload.message, 10, 3000);
		const email = payload.email === undefined || payload.email === ''
			? null
			: text(payload.email, 3, 254);
		if (!subject || !message || (payload.email && !email)) {
			return jsonResponse(400, { error: 'Check the subject, message, and email fields.' });
		}
		if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return jsonResponse(400, { error: 'Enter a valid email address.' });
		}
		const { error } = await client.from('contact_messages').insert({
			roblox_username: robloxUsername,
			display_name: displayName,
			email,
			subject,
			message,
		});
		if (error) throw error;

		return jsonResponse(201, { message: 'Your submission has been received.' });
	} catch (error) {
		console.error('Public submission failed:', error);
		return jsonResponse(500, { error: 'Unable to submit right now. Please try again later.' });
	}
});
