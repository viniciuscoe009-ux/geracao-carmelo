
export default function Footer() {
    return (
        <footer className="site-footer">

            <div
                className="footer-symbol"
                aria-hidden="true"
            >
                ✦
            </div>

            <h3>Geração Carmelo</h3>

            <p>
                Paróquia Nossa Senhora do Carmo
            </p>

            <p>
                <a
                    href="https://www.google.com/maps/search/?api=1&query=Av.+Antonelo+da+Messina+772+São+Paulo"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Av. Antonelo da Messina, 772
                    <br />
                    Jardim Guapira — São Paulo, SP
                </a>
            </p>

            <span className="footer-copyright">
                © {new Date().getFullYear()} Geração Carmelo
            </span>

        </footer>
    );
}
