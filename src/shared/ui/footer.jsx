import { Link } from "react-router-dom";
import { YEAR } from "../../utils/date";
import Logo from "./logo";
import { SUPPORT_EMAIL } from "../../utils/contact_info";

import FOOTER_CONTENTS from "../../utils/footer_contents";

const FooterSection = ({ title, links }) => {
    return (
        <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary">
                {title}
            </h4>

            <ul className="mt-3 space-y-2 text-sm text-secondary">
                {links.map(link => (
                    <li key={link.path}>
                        <Link
                            to={link.path}
                            className="hover:text-primary-background transition-colors"
                        >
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
        <footer className="bg-background-light pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row gap-8">

                    <div className="md:max-w-xs">
                        <Logo />
                        <p className="mt-4 text-sm text-secondary">
                            The country's most trusted open marketplace for independent sellers and unique finds.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 w-full">
                        {FOOTER_CONTENTS.map(section => (
                            <FooterSection
                                key={section.title}
                                title={section.title}
                                links={section.links}
                            />
                        ))}
                    </div>
                </div>
                <div className="mt-16 border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-secondary">
                    <p>© {YEAR} Marketplace Inc. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <a className="hover:text-primary-background transition-colors" href="https://github.com/Gvstave/OpenMarket" target="_blank" rel="noreferrer">
                            Project on GitHub
                        </a>
                        <a className="hover:text-primary-background transition-colors" href={`mailto:${SUPPORT_EMAIL}`}>
                            Email support
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer;