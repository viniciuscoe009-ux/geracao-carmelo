
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronRight } from "lucide-react";

export default function LinkCard({
    title,
    description,
    icon: Icon,
    href,
    featured = false,
    external = false
}) {
    const className = `link-card ${
        featured ? "featured" : ""
    }`;

    const content = (
        <>
            <div className="link-icon" aria-hidden="true">
                {Icon && <Icon />}
            </div>

            <div className="link-content">
                <h2>{title}</h2>
                <p>{description}</p>
            </div>

            <div className="link-arrow" aria-hidden="true">
                {external
                    ? <ArrowUpRight />
                    : <ChevronRight />
                }
            </div>
        </>
    );

    if (external || href.startsWith("#")) {
        return (
            <a
                className={className}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
            >
                {content}
            </a>
        );
    }

    return (
        <Link
            to={href}
            className={className}
        >
            {content}
        </Link>
    );
}
