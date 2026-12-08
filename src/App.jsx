import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import MainLayout from "./shared/layouts/main-layout";
import RequireAuth from "./shared/layouts/require-auth";
import Homepage from "./pages/home";
import SearchResults from "./pages/search-results";
import Deals from "./pages/deals";
import ProductDetails from "./pages/product-details";
import SellerProfile from "./pages/seller-profile";
import Cart from "./pages/cart";
import Sell from "./pages/sell";
import Wanted from "./pages/wanted";
import WantedNew from "./pages/wanted-new";
import Account from "./pages/account";
import AboutUs from "./pages/about-us";
import ContactUs from "./pages/contact-us";
import HelpCenter from "./pages/help-center";
import Terms from "./pages/terms";
import Privacy from "./pages/privacy";
import Returns from "./pages/returns";
import NotFound from "./pages/not-found";
import Login from "./pages/login";
import SignUp from "./pages/sign-up";
import ForgotPassword from "./pages/forgot-password";
import ResetPassword from "./pages/reset-password";
import VerifyEmail from "./pages/verify-email";
import SetBuyerProfile from "./features/auth/set-buyer-profile";
import SetSellerProfile from "./features/auth/set-seller-profile";
import { TOASTER_DURATION } from "./utils/toaster_duration";

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/seller-profile/:sellerId" element={<SellerProfile />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/sell" element={<Sell />} />
          <Route path="/wanted" element={<Wanted />} />
          <Route element={<RequireAuth />}>
            <Route path="/wanted/new" element={<WantedNew />} />
            <Route path="/account" element={<Account />} />
          </Route>
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/help-center" element={<HelpCenter />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/set-buyer-profile" element={<SetBuyerProfile />} />
        <Route path="/set-seller-profile" element={<SetSellerProfile />} />
      </Routes>
      <Toaster position="top-center" toastOptions={{ duration: TOASTER_DURATION }} />
    </>
  );
}
