import Button from "../ui/button";

const HeroSection = () => {
    return (
        <section className="rounded-lg bg-primary px-6 py-14 text-white md:px-12 md:py-20">
            <div className="max-w-2xl">
                <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                    Buy from independent sellers, or open your own shop.
                </h1>
                <p className="mt-4 text-lg text-slate-300">
                    Find products from small shops, order straight to the seller on WhatsApp, or post what you are
                    looking for and let sellers come to you.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Button to="/search" size="lg">Browse products</Button>
                    <Button to="/wanted/new" variant="outline-light" size="lg">Post a request</Button>
                </div>
            </div>
        </section>
    )
}

export default HeroSection;
