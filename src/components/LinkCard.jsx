
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function LinkCard({ title, icon: Icon, url }) {
  const content = (
    <>
      <Icon size={23} className="link-icon" />

      <span className="link-title">{title}</span>

      <ArrowUpRight size={19} className="link-arrow" />
    </>
  );

  if (!url) {
    return (
      <button className="link-card" disabled>
        {content}
      </button>
    );
  }

  if (url.startsWith("/")) {
    return (
      <Link className="link-card" to={url}>
        {content}
      </Link>
    );
  }

  return (
    <a
      className="link-card"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  );
}
