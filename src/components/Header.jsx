
import logo from "../assets/img/logo/logo-carmelo.jpg";

export default function Header() {
    return (
        <header className="profile-header">

            <div className="profile-logo">
                <img
                    src={logo}
                    alt="Logotipo da Geração Carmelo"
                />
            </div>

            <span className="profile-eyebrow">
                Paróquia Nossa Senhora do Carmo
            </span>

            <h1>
                Geração
                <br />
                Carmelo
            </h1>

            <p className="profile-description">
                Juventude em busca da santidade.
                Sob o manto da Virgem do Carmo.
            </p>

            <div
                className="profile-decoration"
                aria-hidden="true"
            >
                ✦
            </div>

        </header>
    );
}
