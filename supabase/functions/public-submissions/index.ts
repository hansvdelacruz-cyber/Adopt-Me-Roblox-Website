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

type RequestedHouse = {
	house_id: string;
	quantity: number;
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

function validEmail(value: unknown): string | null {
	const email = text(value, 3, 254);
	return email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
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
		const parsed: unknown = await request.json();
		if (!isRecord(parsed)) return jsonResponse(400, { error: 'Request must contain a JSON object.' });
		body = parsed;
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
	if (!robloxUsername) {
		return jsonResponse(400, { error: 'Enter a valid Roblox username.' });
	}
	if (body.type !== 'message' && body.type !== 'trade_request') {
		return jsonResponse(400, { error: 'Unknown submission type.' });
	}

	const email = validEmail(payload.email);
	if (!email) return jsonResponse(400, { error: 'Enter a valid email address.' });
	const displayName = body.type === 'message'
		? text(payload.display_name, 1, 60)
		: robloxUsername;
	if (!displayName) return jsonResponse(400, { error: 'Enter a valid display name.' });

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

		if (body.type === 'message') {
			const subject = text(payload.subject, 3, 120);
			const message = text(payload.message, 10, 3000);
			if (!subject || !message) {
				return jsonResponse(400, { error: 'Check the subject and message fields.' });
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
		}

		if (!Array.isArray(payload.items) || payload.items.length < 1 || payload.items.length > 50) {
			return jsonResponse(400, { error: 'Select between 1 and 50 houses for a trade request.' });
		}
		const requestedHouses: RequestedHouse[] = [];
		const requestedIds = new Set<string>();
		for (const item of payload.items) {
			if (!isRecord(item)
				|| typeof item.house_id !== 'string'
				|| !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(item.house_id)
				|| typeof item.quantity !== 'number'
				|| !Number.isInteger(item.quantity)
				|| item.quantity < 1
				|| item.quantity > 10) {
				return jsonResponse(400, { error: 'Each house must have a valid ID and a quantity from 1 to 10.' });
			}
			if (requestedIds.has(item.house_id)) {
				return jsonResponse(400, { error: 'The cart contains a duplicate house listing.' });
			}
			requestedIds.add(item.house_id);
			requestedHouses.push({ house_id: item.house_id, quantity: item.quantity });
		}

		if (payload.notes !== undefined && typeof payload.notes !== 'string') {
			return jsonResponse(400, { error: 'Trade notes must be text.' });
		}
		const notes = typeof payload.notes === 'string' ? payload.notes.trim() : '';
		if (notes.length > 1000) return jsonResponse(400, { error: 'Trade notes must be 1000 characters or fewer.' });

		const { data: houses, error: housesError } = await client
			.from('houses')
			.select('id,name,price,price_currency,category,available,status')
			.in('id', [...requestedIds]);
		if (housesError) throw housesError;
		const housesById = new Map((houses ?? []).map((house) => [house.id, house]));
		if (housesById.size !== requestedHouses.length) {
			return jsonResponse(409, { error: 'One or more selected houses are no longer available.' });
		}
		for (const { house_id } of requestedHouses) {
			const house = housesById.get(house_id);
			if (!house || house.status !== 'published' || !house.available) {
				return jsonResponse(409, { error: 'One or more selected houses are no longer available.' });
			}
		}

		const totalBuildCount = requestedHouses.reduce((total, item) => total + item.quantity, 0);
		const houseLines = requestedHouses.map(({ house_id, quantity }) => {
			const house = housesById.get(house_id);
			if (!house) throw new Error('A selected house was not found after validation.');
			const price = Number(house.price);
			if (!Number.isFinite(price) || price < 0) throw new Error(`Invalid stored price for house ${house.id}.`);
			const formattedPrice = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(price);
			return `- ${house.name} (x${quantity}) — ${formattedPrice} ${house.price_currency} each [${house.category}]`;
		});
		const message = [
			'Customer Information:',
			`Roblox Username: ${robloxUsername}`,
			`Email Address: ${email}`,
			`Extra Trade Notes: ${notes || 'None'}`,
			'',
			'Requested Houses:',
			...houseLines,
			'',
			`Total Build Count: ${totalBuildCount}`,
		].join('\n');
		if (message.length > 3000) {
			return jsonResponse(400, { error: 'This trade request is too long. Remove some houses or shorten your notes.' });
		}
		const subject = `Trade request — @${robloxUsername}`;
		const { error } = await client.from('contact_messages').insert({
			roblox_username: robloxUsername,
			display_name: displayName,
			email,
			subject,
			message,
		});
		if (error) throw error;

		return jsonResponse(201, { message: 'Your trade request has been received.' });
	} catch (error) {
		console.error('Public submission failed:', error);
		return jsonResponse(500, { error: 'Unable to submit right now. Please try again later.' });
	}
});
