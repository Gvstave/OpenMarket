import './App.css';
import Login from './pages/login';
import SignUp from './pages/sign-up';
import SetBuyerProfile from './features/auth/set-buyer-profile';
import SetSellerProfile from './features/auth/set-seller-profile';
import Homepage from './pages/home';
import ProductDetails from './pages/product-details';
import { Navigate, Route, Routes } from "react-router-dom";
import { TOASTER_DURATION } from './utils/toaster_duration';
import { Toaster } from 'react-hot-toast';
import AboutUs from './pages/about-us';
import ContactUs from './pages/contact-us';
import HelpCenter from './pages/help-center';
import SearchResults from './pages/search-results';
import SellerProfile from './pages/seller-profile';
import MainLayout from './shared/layouts/main-layout';
import Deals from './pages/deals';
import InformationPage from './pages/information-page';
import Cart from './pages/cart';
import { CartProvider } from './shared/cart-provider';
import { useAuth } from '@clerk/react';
import AuthSetupNotice from './shared/auth-setup-notice';

function ClerkProtectedRoute({ children }) {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <p className="p-8 text-center text-secondary" role="status">Loading your account…</p>;
  }

  return isSignedIn ? children : <Navigate to="/login" replace />;
}

function ProfileRoute({ children }) {
  if (!import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.trim()) {
    return <AuthSetupNotice />;
  }

  return <ClerkProtectedRoute>{children}</ClerkProtectedRoute>;
}

export default function App() {
  return (
    <CartProvider>
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/sell" element={<Navigate to="/sign-up?participant=seller" replace />} />
          <Route path="/help" element={<Navigate to="/help-center" replace />} />
          <Route path="/community" element={<SearchResults />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/help-center" element={<HelpCenter />} />
          <Route path="/seller-profile" element={<SellerProfile />} />
          <Route path="/seller-profile/:sellerId" element={<SellerProfile />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/partnerships" element={<InformationPage />} />
          <Route path="/report-issue" element={<InformationPage />} />
          <Route path="/trust-safety" element={<InformationPage />} />
          <Route path="/seller-hub" element={<InformationPage />} />
          <Route path="/merchant-rules" element={<InformationPage />} />
          <Route path="/marketing-tools" element={<InformationPage />} />
          <Route path="/fees" element={<InformationPage />} />
          <Route path="/privacy-policy" element={<InformationPage />} />
          <Route path="/terms-of-service" element={<InformationPage />} />
          <Route path="/cookie-policy" element={<InformationPage />} />
        </Route>
        <Route path="/login/*" element={<Login />} />
        <Route path="/sign-up/*" element={<SignUp />} />
        <Route path="/set-buyer-profile" element={<ProfileRoute><SetBuyerProfile /></ProfileRoute>} />
        <Route path="/set-seller-profile" element={<ProfileRoute><SetSellerProfile /></ProfileRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: TOASTER_DURATION,
          style: {
            background: "#fff",
            color: "#333",
            borderRadius: "8px",
          },
        }}
        duration={TOASTER_DURATION}
      />
    </>
    </CartProvider>
  );
}

