import HeroSection from "../shared/sections/hero";
import CategoryPill from "../shared/sections/category-pill";
import FlashDealsSection from "../shared/sections/flash-deals-section";
import TrendingProductSection from "../shared/sections/trending-product-section";
import TopMakersSection from "../shared/sections/top-makers-section";
import ForYouSection from "../shared/sections/for-you-section";
import WantedPreview from "../shared/sections/wanted-preview";
import Product from "../shared/sections/product";
import { usePageMeta } from "../lib/use-page-meta";

export default function Homepage() {
    usePageMeta("", "Buy from independent sellers, order on WhatsApp, or post what you are looking for.");

    return (
        <div className="mx-auto flex w-full max-w-360 flex-col gap-12 px-4 py-8 sm:px-6 lg:px-8">
            <HeroSection />
            <CategoryPill />
            <ForYouSection />
            <FlashDealsSection />
            <TrendingProductSection />
            <TopMakersSection />
            <Product />
            <WantedPreview />
        </div>
    )
}
