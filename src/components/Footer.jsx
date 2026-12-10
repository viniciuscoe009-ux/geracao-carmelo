
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-line"></div>

      <p>GERAÇÃO CARMELO</p>

      <span>
        © {new Date().getFullYear()} — Todos os direitos reservados.
      </span>
    </footer>
  );
}
