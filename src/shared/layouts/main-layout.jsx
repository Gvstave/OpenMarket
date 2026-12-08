import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../ui/header";
import Footer from "../ui/footer";
import VerifyEmailBanner from "../ui/verify-email-banner";

const MainLayout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <VerifyEmailBanner />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
