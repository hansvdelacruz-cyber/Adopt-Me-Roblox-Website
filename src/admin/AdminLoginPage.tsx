import { useEffect, useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthLayout, authButtonClass, authInputClass } from '../auth/AuthLayout';
import { useAuth } from '../auth/AuthContext';
import { supabase, supabaseConfigured } from '../auth/supabase';
import { adminPath } from './adminPaths';
import useNoIndexRobots from './useNoIndexRobots';

export default function AdminLoginPage() {
	useNoIndexRobots();
	const navigate = useNavigate();
	const location = useLocation();
	const { user, isAdmin, isAdminLoading } = useAuth();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const wasUnauthorized = Boolean((location.state as { unauthorized?: boolean } | null)?.unauthorized);

	useEffect(() => {
		if (user && !isAdminLoading && isAdmin) {
			navigate(adminPath('/dashboard'), { replace: true });
		}
	}, [isAdmin, isAdminLoading, navigate, user]);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setErrorMessage(null);
		if (!supabaseConfigured || !supabase) {
			setErrorMessage('Supabase is not configured. Check the public client settings in .env.local.');
			return;
		}

		setIsSubmitting(true);
		try {
			const { data, error } = await supabase.auth.signInWithPassword({ email, password });
			if (error) throw error;
			const { data: membership, error: membershipError } = await supabase
				.from('admin_users')
				.select('user_id')
				.eq('user_id', data.user.id)
				.maybeSingle();
			if (membershipError) throw membershipError;
			if (!membership) {
				const { error: signOutError } = await supabase.auth.signOut();
				if (signOutError) throw signOutError;
				throw new Error('This account is not authorized for the private admin area.');
			}
			navigate(adminPath('/dashboard'), { replace: true });
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to sign in.');
		} finally {
			setIsSubmitting(false);
		}
	}

	return (
		<AuthLayout
			eyebrow="PRIVATE CREATOR ACCESS"
			title="Admin sign-in"
			description="Sign in with the owner account authorized in Supabase. Public visitors do not need an account."
		>
			{wasUnauthorized && <p role="alert" className="mb-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">This account is not authorized for the admin area.</p>}
			{user && !isAdminLoading && !isAdmin && (
				<p role="alert" className="mb-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">Your signed-in account does not have administrator access.</p>
			)}
			<form className="space-y-5" onSubmit={handleSubmit}>
				<label className="block space-y-2 text-sm font-semibold" htmlFor="admin-email">
					Email address
					<input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className={authInputClass} />
				</label>
				<label className="block space-y-2 text-sm font-semibold" htmlFor="admin-password">
					Password
					<input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className={authInputClass} />
				</label>
				{errorMessage && <p role="alert" className="text-sm text-red-700">{errorMessage}</p>}
				<button type="submit" disabled={isSubmitting} className={authButtonClass}>
					{isSubmitting ? 'Signing in…' : 'Sign in to admin'}
				</button>
			</form>
			<p className="mt-6 text-xs leading-5 text-[#76677C]">
				Admin accounts are created and authorized privately by the site owner. There is no public admin registration.
			</p>
		</AuthLayout>
	);
}
