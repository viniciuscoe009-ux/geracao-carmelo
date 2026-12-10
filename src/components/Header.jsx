
import { Cross } from "lucide-react";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        <Cross size={48} strokeWidth={1.5} />
      </div>

      <h1 className="brand">
        <span>GERAÇÃO</span>
        CARMELO
      </h1>

      <p className="subtitle">
        Uma geração que vive pela fé.
      </p>

      <p className="description">
        Conectados por um propósito, unidos em Cristo.
      </p>
    </header>
  );
}
