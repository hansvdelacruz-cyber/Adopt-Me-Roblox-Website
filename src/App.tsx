import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { CartProvider } from './cart/CartContext';
import RequireAdmin from './admin/RequireAdmin';
import { adminBasePath, adminPath } from './admin/adminPaths';
import AdminLoginPage from './admin/AdminLoginPage';
import DashboardPage from './admin/DashboardPage';
import HouseEditorPage from './admin/HouseEditorPage';
import HousesPage from './admin/HousesPage';
import MessagesPage from './admin/MessagesPage';
import AboutPage from './pages/About';
import ContactPage from './public/ContactPage';
import HomePage from './public/HomePage';
import HouseDetailsPage from './public/HouseDetailsPage';
import HouseGalleryPage from './public/HouseGalleryPage';
import TradingSafetyPage from './public/TradingSafetyPage';

function AppRoutes() {
	return (
		<Routes>
			<Route path="/" element={<HomePage />} />
			<Route path="/houses" element={<HouseGalleryPage />} />
			<Route path="/houses/:id" element={<HouseDetailsPage />} />
			<Route path="/contact" element={<ContactPage />} />
			<Route path="/trading-safety" element={<TradingSafetyPage />} />
			<Route path="/About" element={<AboutPage />} />

			<Route path="/admin" element={<Navigate to="/" replace />} />
			<Route path="/admin/login" element={<Navigate to="/" replace />} />
			<Route path="/admin/*" element={<Navigate to="/" replace />} />
			{adminBasePath && (
				<>
					<Route path={adminBasePath} element={<Navigate to={adminPath('/dashboard')} replace />} />
					<Route path={adminPath('/login')} element={<AdminLoginPage />} />
					<Route element={<RequireAdmin />}>
						<Route path={adminPath('/dashboard')} element={<DashboardPage />} />
						<Route path={adminPath('/houses')} element={<HousesPage />} />
						<Route path={adminPath('/houses/add')} element={<HouseEditorPage />} />
						<Route path={adminPath('/houses/:id/edit')} element={<HouseEditorPage />} />
						<Route path={adminPath('/messages')} element={<MessagesPage />} />
					</Route>
				</>
			)}

			<Route path="/Home" element={<Navigate to="/" replace />} />
			<Route path="/HomeMobile" element={<Navigate to="/" replace />} />
			<Route path="/ExploreHouses" element={<Navigate to="/houses" replace />} />
			<Route path="/ExploreHousesTablet" element={<Navigate to="/houses" replace />} />
			<Route path="/Categories" element={<Navigate to="/houses" replace />} />
			<Route path="/HouseDetails" element={<Navigate to="/houses" replace />} />
			<Route path="/Contact" element={<Navigate to="/contact" replace />} />
			<Route path="/CustomerSignIn" element={<Navigate to="/" replace />} />
			<Route path="/CustomerRegistration" element={<Navigate to="/" replace />} />
			<Route path="/ForgotPassword" element={<Navigate to="/" replace />} />
			<Route path="/ResetPassword" element={<Navigate to="/" replace />} />
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	);
}

export default function App() {
	return (
		<AuthProvider>
			<BrowserRouter>
				<CartProvider>
					<AppRoutes />
				</CartProvider>
			</BrowserRouter>
		</AuthProvider>
	);
}
