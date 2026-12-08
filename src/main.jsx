import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import ErrorBoundary from "./shared/ui/error-boundary";
import { AuthProvider } from "./context/auth-context";
import { ReviewsProvider } from "./context/reviews-context";
import { CatalogProvider } from "./context/catalog-context";
import { CartProvider } from "./context/cart-context";
import { InquiriesProvider } from "./context/inquiries-context";
import { WantedProvider } from "./context/wanted-context";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <ReviewsProvider>
            <CatalogProvider>
              <CartProvider>
                <InquiriesProvider>
                  <WantedProvider>
                    <App />
                  </WantedProvider>
                </InquiriesProvider>
              </CartProvider>
            </CatalogProvider>
          </ReviewsProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
);
