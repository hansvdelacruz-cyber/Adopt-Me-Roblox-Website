import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import AdminLayout from './AdminLayout';
import { adminPath } from './adminPaths';
import useNoIndexRobots from './useNoIndexRobots';

export type AdminOutletContext = {
	addHouseFiles: File[];
	setAddHouseFiles: (files: File[]) => void;
};

export default function RequireAdmin() {
	useNoIndexRobots();
	const { user, isLoading, isAdmin, isAdminLoading, authError } = useAuth();
	const location = useLocation();
	const [addHouseFiles, setAddHouseFiles] = useState<File[]>([]);

	useEffect(() => {
		if (!user || (!isAdminLoading && !isAdmin)) setAddHouseFiles([]);
	}, [isAdmin, isAdminLoading, user]);

	if (isLoading || isAdminLoading) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-[#FFF9FC] text-[#725693]">
				<p role="status">Verifying administrator access…</p>
			</div>
		);
	}
	if (!user) {
		return <Navigate to={adminPath('/login')} replace state={{ from: location }} />;
	}
	if (authError) {
		return (
			<div className="mx-auto mt-20 max-w-lg rounded-2xl bg-white p-8 text-[#382940] shadow">
				<h1 className="text-xl font-bold">Admin access could not be verified</h1>
				<p role="alert" className="mt-3 text-sm text-red-700">{authError}</p>
			</div>
		);
	}
	if (!isAdmin) {
		return <Navigate to={adminPath('/login')} replace state={{ unauthorized: true }} />;
	}

	return (
		<AdminLayout>
			<Outlet context={{ addHouseFiles, setAddHouseFiles }} />
		</AdminLayout>
	);
}
