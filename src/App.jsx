
import { useEffect } from "react";

import {
    Routes,
    Route,
    useLocation
} from "react-router-dom";

import {
    Images,
    MessageCircle,
    CalendarDays,
    MapPin
} from "lucide-react";

import Header from "./components/Header";
import LinkCard from "./components/LinkCard";
import Footer from "./components/Footer";
import ProximoEncontro from "./components/ProximoEncontro";

import Galeria from "./pages/Galeria";
import Agenda from "./pages/Agenda";

import "./styles/global.css";

const WHATSAPP_URL = "";

const MAPS_URL =
    "https://www.google.com/maps/search/?api=1&query=Av.+Antonelo+da+Messina+772+São+Paulo";

function ScrollToTop() {

    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

function Home() {
    return (
        <main className="home-page">

            <div className="home-container">

                <Header />

                <ProximoEncontro />

                <section
                    className="links-section"
                    aria-label="Links principais"
                >

                    <span className="section-label">
                        Explore nossa comunidade
                    </span>

                    <LinkCard
                        title="Galeria de fotos"
                        description="Reviva os momentos da nossa geração."
                        icon={Images}
                        href="/galeria"
                        featured
                    />

                    <LinkCard
                        title="Nossos encontros"
                        description="Confira nosso calendário de eventos."
                        icon={CalendarDays}
                        href="/agenda"
                    />

                    {WHATSAPP_URL && (
                        <LinkCard
                            title="Fale conosco"
                            description="Entre em contato pelo WhatsApp."
                            icon={MessageCircle}
                            href={WHATSAPP_URL}
                            external
                        />
                    )}

                    <LinkCard
                        title="Como chegar"
                        description="Venha nos visitar na paróquia."
                        icon={MapPin}
                        href={MAPS_URL}
                        external
                    />

                </section>

                <section
                    className="about-section"
                    id="encontros"
                >

                    <span className="about-tag">
                        Quem somos
                    </span>

                    <h2>Uma geração de fé.</h2>

                    <p>
                        Somos o grupo de jovens da Paróquia
                        Nossa Senhora do Carmo. Buscamos
                        fortalecer nossa fé, criar vínculos
                        de amizade e viver momentos de
                        comunhão, oração e encontro com Deus.
                    </p>

                    <br />

                    <p>
                        Venha fazer parte dessa geração!
                    </p>

                </section>

                <Footer />

            </div>

        </main>
    );
}

export default function App() {
    return (
        <>
            <ScrollToTop />

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/galeria"
                    element={<Galeria />}
                />

                <Route
                    path="/agenda"
                    element={<Agenda />}
                />

            </Routes>
        </>
    );
}
