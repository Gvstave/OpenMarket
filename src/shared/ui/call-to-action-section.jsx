import Button from "./button";

const CallToActionSection = ({ title, description, primaryAction, secondaryAction }) => {
    return (
        <section className="bg-primary-background px-4 py-16 text-white">
            <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold">{title}</h2>
                <p className="mt-3 text-lg text-white/85">{description}</p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    {primaryAction && (
                        <Button to={primaryAction.to} variant="light" size="lg">
                            {primaryAction.label}
                        </Button>
                    )}
                    {secondaryAction && (
                        <Button to={secondaryAction.to} variant="outline-light" size="lg">
                            {secondaryAction.label}
                        </Button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default CallToActionSection;
