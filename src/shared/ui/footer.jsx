import { Link } from "react-router-dom";
import { YEAR } from "../../utils/date";
import Logo from "./logo";
import FOOTER_CONTENTS from "../../utils/footer_contents";

const FooterSection = ({ title, links }) => {
    return (
        <div>
            <h4 className="text-sm font-semibold text-primary">{title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-secondary">
                {links.map((link) => (
                    <li key={link.path}>
                        <Link to={link.path} className="transition-colors hover:text-primary-background">
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}

const Footer = () => {
    return (
        <footer className="mt-16 border-t border-border bg-white">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-10 md:flex-row md:justify-between">
                    <div className="md:max-w-xs">
                        <Logo />
                        <p className="mt-4 text-sm text-secondary">
                            A marketplace where independent sellers list their products and buyers find them.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:gap-12">
                        {FOOTER_CONTENTS.map((section) => (
                            <FooterSection key={section.title} title={section.title} links={section.links} />
                        ))}
                    </div>
                </div>
                <p className="mt-10 border-t border-border pt-6 text-sm text-secondary">
                    &copy; {YEAR} OpenMarket
                </p>
            </div>
        </footer>
    )
}

export default Footer;
