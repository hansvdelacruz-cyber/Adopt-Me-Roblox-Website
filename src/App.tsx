import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { CartProvider } from './cart/CartContext';
import RequireAdmin from './admin/RequireAdmin';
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

			<Route path="/admin/login" element={<AdminLoginPage />} />
			<Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
			<Route element={<RequireAdmin />}>
				<Route path="/admin/dashboard" element={<DashboardPage />} />
				<Route path="/admin/houses" element={<HousesPage />} />
				<Route path="/admin/houses/add" element={<HouseEditorPage />} />
				<Route path="/admin/houses/:id/edit" element={<HouseEditorPage />} />
				<Route path="/admin/messages" element={<MessagesPage />} />

				<Route path="/DashboardOverview" element={<Navigate to="/admin/dashboard" replace />} />
				<Route path="/ManageHouses" element={<Navigate to="/admin/houses" replace />} />
				<Route path="/AddNewHouse" element={<Navigate to="/admin/houses/add" replace />} />
				<Route path="/PrivateInbox" element={<Navigate to="/admin/messages" replace />} />
				<Route path="/Settings" element={<Navigate to="/admin/dashboard" replace />} />
			</Route>

			<Route path="/AdminLogin" element={<Navigate to="/admin/login" replace />} />
			<Route path="/Login" element={<Navigate to="/admin/login" replace />} />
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
