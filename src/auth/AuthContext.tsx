import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from './supabase';

type AuthContextValue = {
	user: User | null;
	isLoading: boolean;
	isAdmin: boolean;
	isAdminLoading: boolean;
	authError: string | null;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
	const [user, setUser] = useState<User | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isAdmin, setIsAdmin] = useState(false);
	const [isAdminLoading, setIsAdminLoading] = useState(true);
	const [authError, setAuthError] = useState<string | null>(null);

	useEffect(() => {
		if (!supabase) {
			setAuthError('Supabase is not configured. Check the public client settings in .env.local.');
			setIsLoading(false);
			setIsAdminLoading(false);
			return;
		}

		let isActive = true;
		const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
			if (isActive) {
				setUser(session?.user ?? null);
				setIsLoading(false);
			}
		});

		void supabase.auth.getSession()
			.then(({ data, error }) => {
				if (!isActive) return;
				if (error) setAuthError(error.message);
				setUser(data.session?.user ?? null);
				setIsLoading(false);
			})
			.catch((error: unknown) => {
				if (!isActive) return;
				setAuthError(
					error instanceof Error ? error.message : 'Unable to load your sign-in session.',
				);
				setIsLoading(false);
			});

		return () => {
			isActive = false;
			subscription.unsubscribe();
		};
	}, []);

	useEffect(() => {
		if (isLoading) return;
		if (!user) {
			setIsAdmin(false);
			setIsAdminLoading(false);
			return;
		}
		if (!supabase) {
			setIsAdmin(false);
			setIsAdminLoading(false);
			return;
		}

		let isActive = true;
		setIsAdminLoading(true);
		setAuthError(null);
		void (async () => {
			try {
				const { data, error } = await supabase
					.from('admin_users')
					.select('user_id')
					.eq('user_id', user.id)
					.maybeSingle();
				if (!isActive) return;
				if (error) {
					setAuthError(error.message);
					setIsAdmin(false);
				} else {
					setIsAdmin(Boolean(data));
				}
				setIsAdminLoading(false);
			} catch (error) {
				if (!isActive) return;
				setAuthError(error instanceof Error ? error.message : 'Unable to verify admin access.');
				setIsAdmin(false);
				setIsAdminLoading(false);
			}
		})();

		return () => {
			isActive = false;
		};
	}, [isLoading, user]);

	return (
		<AuthContext.Provider value={{ user, isLoading, isAdmin, isAdminLoading, authError }}>
			{children}
		</AuthContext.Provider>
	);
}

export function useAuth() {
	const context = useContext(AuthContext);
	if (!context) throw new Error('useAuth must be used inside AuthProvider.');
	return context;
}
